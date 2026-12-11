const topics = new Map([
	['travel', 'Getting around & travel planning'],
	['heritage', 'Heritage sites & local guides'],
	['events', 'Festivals & community events'],
	['feedback', 'Visitor feedback'],
]);

export interface VisitorInquiry {
	name: string;
	email: string;
	topicLabel: string;
	message: string;
}

function getFormValue(formData: FormData, key: string): string {
	const value = formData.get(key);
	return typeof value === 'string' ? value.trim() : '';
}

export function parseVisitorInquiry(formData: FormData): VisitorInquiry | null {
	const name = getFormValue(formData, 'name');
	const email = getFormValue(formData, 'email');
	const topic = getFormValue(formData, 'topic');
	const topicLabel = topics.get(topic);
	const message = getFormValue(formData, 'message');
	const emailLooksValid = email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

	if (!name || name.length > 100 || !emailLooksValid || !message || message.length > 2000 || !topicLabel) {
		return null;
	}

	return { name, email, topicLabel, message };
}
