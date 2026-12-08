const asyncHandler = require('express-async-handler');
const Contact = require('../models/contactModel');

// 전체 연락처 보기
const getAllContacts = asyncHandler(async (req, res) => {
	const contacts = await Contact.find();
	res.render("index", { contacts: contacts });
});

// 연락처 추가 화면 보여주기 (GET /contacts/add)
const addContactForm = (req, res) => {
	res.render("add");
};

// 새 연락처 저장하기 (POST /contacts/add 또는 /contacts)
const createContact = asyncHandler(async (req, res) => {
	const { name, email, phone } = req.body;
	if (!name || !email || !phone) {
		res.status(400);
		throw new Error('Please provide name, email, and phone');
	}
	await Contact.create({ name, email, phone });
	res.redirect("/contacts");
});

// 연락처 수정 화면 보여주기 (GET /contacts/:id)
const getContact = asyncHandler(async (req, res) => {
	const contact = await Contact.findById(req.params.id);
	res.render("update", { contact: contact });
});

// 연락처 수정 처리하기 (PUT /contacts/:id)
const updateContact = asyncHandler(async (req, res) => {
	const id = req.params.id;
	const { name, email, phone } = req.body;
	await Contact.findByIdAndUpdate(id, { name, email, phone });
	res.redirect("/contacts");
});

// 연락처 삭제 처리하기 (DELETE /contacts/:id)
const deleteContact = asyncHandler(async (req, res) => {
	await Contact.findByIdAndDelete(req.params.id);
	res.redirect("/contacts");
});

module.exports = {
	getAllContacts,
	addContactForm,
	createContact,
	getContact,
	updateContact,
	deleteContact
};