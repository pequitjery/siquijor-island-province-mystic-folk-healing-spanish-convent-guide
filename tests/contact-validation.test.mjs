import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseVisitorInquiry } from '../src/lib/contact-validation.ts';

function makeFormData(overrides = {}) {
	const values = {
		name: ' Island visitor ',
		email: ' visitor@example.com ',
		topic: 'travel',
		message: ' How do I get to Siquijor? ',
		...overrides,
	};
	const formData = new FormData();

	for (const [key, value] of Object.entries(values)) {
		formData.set(key, value);
	}

	return formData;
}

test('parses and trims a valid visitor inquiry', () => {
	assert.deepEqual(parseVisitorInquiry(makeFormData()), {
		name: 'Island visitor',
		email: 'visitor@example.com',
		topicLabel: 'Getting around & travel planning',
		message: 'How do I get to Siquijor?',
	});
});

test('rejects missing fields and invalid email addresses', () => {
	assert.equal(parseVisitorInquiry(makeFormData({ name: '' })), null);
	assert.equal(parseVisitorInquiry(makeFormData({ email: 'not-an-email' })), null);
});

test('rejects values over the server-side length limits', () => {
	assert.equal(parseVisitorInquiry(makeFormData({ name: 'n'.repeat(101) })), null);
	assert.equal(parseVisitorInquiry(makeFormData({ message: 'm'.repeat(2001) })), null);
});

test('rejects topics not offered by the inquiry form', () => {
	assert.equal(parseVisitorInquiry(makeFormData({ topic: 'other' })), null);
});
