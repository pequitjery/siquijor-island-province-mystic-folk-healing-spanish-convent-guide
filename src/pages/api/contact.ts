import type { APIRoute } from 'astro';
import { CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL, RESEND_API_KEY } from 'astro:env/server';
import { Resend } from 'resend';
import { parseVisitorInquiry } from '../../lib/contact-validation';

export const prerender = false;

export const POST: APIRoute = async ({ request, redirect }) => {
	let formData: FormData;

	try {
		formData = await request.formData();
	} catch (error) {
		console.error('Unable to parse visitor inquiry form submission', error);
		return redirect('/error', 303);
	}

	if (formData.get('website')) {
		return redirect('/thanks', 303);
	}

	const inquiry = parseVisitorInquiry(formData);
	if (!inquiry) {
		return redirect('/error', 303);
	}

	if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
		console.error('Missing RESEND_API_KEY, CONTACT_TO_EMAIL, or CONTACT_FROM_EMAIL');
		return redirect('/error', 303);
	}

	const resend = new Resend(RESEND_API_KEY);

	try {
		const { error } = await resend.emails.send({
			from: CONTACT_FROM_EMAIL,
			to: CONTACT_TO_EMAIL,
			replyTo: inquiry.email,
			subject: 'New visitor inquiry — Siquijor Island Guide',
			text: `Name: ${inquiry.name}\nEmail: ${inquiry.email}\nTopic: ${inquiry.topicLabel}\n\n${inquiry.message}`,
		});

		if (error) {
			console.error('Resend could not send visitor inquiry', error);
			return redirect('/error', 303);
		}
	} catch (error) {
		console.error('Resend request failed while sending visitor inquiry', error);
		return redirect('/error', 303);
	}

	return redirect('/thanks', 303);
};
