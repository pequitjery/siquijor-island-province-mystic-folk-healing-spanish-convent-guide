import type { APIRoute } from 'astro';
import { CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL, RESEND_API_KEY } from 'astro:env/server';
import { Resend } from 'resend';

export const prerender = false;

const topics = new Map([
	['travel', 'Getting around & travel planning'],
	['heritage', 'Heritage sites & local guides'],
	['events', 'Festivals & community events'],
	['feedback', 'Visitor feedback'],
]);

function getFormValue(formData: FormData, key: string): string {
	const value = formData.get(key);
	return typeof value === 'string' ? value.trim() : '';
}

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

	const name = getFormValue(formData, 'name');
	const email = getFormValue(formData, 'email');
	const topic = getFormValue(formData, 'topic');
	const topicLabel = topics.get(topic);
	const message = getFormValue(formData, 'message');
	const emailLooksValid = email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

	if (!name || name.length > 100 || !emailLooksValid || !message || message.length > 2000 || !topicLabel) {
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
			replyTo: email,
			subject: 'New visitor inquiry — Siquijor Island Guide',
			text: `Name: ${name}\nEmail: ${email}\nTopic: ${topicLabel}\n\n${message}`,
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
