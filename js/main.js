const btn = document.querySelector('.button__burger')
const openMenu = document.querySelector('.mobile__menu')
const overlay = document.querySelector('.overlay')
const menuList = document.querySelector('.menu__list')
const contacts = document.querySelector('.header__contacts')
const headerInner = document.querySelector('.header__inner')
const nav = document.querySelector('.header__menu')

function closeMenu() {
	overlay.classList.remove('active--overlay')
	openMenu.classList.remove('active--menu')
	btn.classList.remove('burger--active')
}

function lockScroll() {
	document.body.style.overflow = 'hidden'
}

function unlockScroll() {
	document.body.style.overflow = ''
}

function moveElements() {
	const width = window.innerWidth

	if (width <= 950) {
		if (!openMenu.contains(menuList)) openMenu.append(menuList)
	} else {
		if (!nav.contains(menuList)) nav.append(menuList)
		closeMenu()
	}

	if (width <= 530) {
		if (!openMenu.contains(contacts)) openMenu.append(contacts)
	} else {
		if (!headerInner.contains(contacts)) headerInner.insertBefore(contacts, btn)
	}
}

btn.addEventListener('click', () => {
	overlay.classList.toggle('active--overlay')
	openMenu.classList.toggle('active--menu')
	btn.classList.toggle('burger--active')
})

overlay.addEventListener('click', () => {
	if (openMenu.classList.contains('active--menu')) {
		closeMenu()
	}
	const modal = document.querySelector('.modal')
	if (modal && modal.classList.contains('active--modal')) {
		closeModalWindow()
	}
})

window.addEventListener(
	'scroll',
	() => {
		if (openMenu.classList.contains('active--menu')) {
			closeMenu()
		}
	},
	{ passive: true },
)

window.addEventListener('resize', moveElements)
window.addEventListener('DOMContentLoaded', moveElements)

const modalForm = document.querySelector('.modal__form')
const modalBtn = document.querySelector('.modal__button')

modalForm.addEventListener('input', () => {
	if (modalForm.checkValidity()) {
		modalBtn.removeAttribute('disabled')
	} else {
		modalBtn.setAttribute('disabled', 'true')
	}
})
const phoneInput = document.getElementById('modal-phone')
const maskOptions = {
	mask: '+{7}(000) 000-00-00',
}
const mask = IMask(phoneInput, maskOptions)

const checkForm = document.querySelector('.check__form')
const checkBtn = document.querySelector('.check__button')

checkForm.addEventListener('input', () => {
	if (checkForm.checkValidity()) {
		checkBtn.removeAttribute('disabled')
	} else {
		checkBtn.setAttribute('disabled', 'true')
	}
})

const phoneInputCheck = document.getElementById('phone')
const maskOptionsCheck = {
	mask: '+{7}(000) 000-00-00',
}
const maskCheck = IMask(phoneInputCheck, maskOptionsCheck)

const btnClick = document.querySelectorAll('.modal--window')
const closeModal = document.querySelector('.modal__close')

btnClick.forEach(btnClick => {
	btnClick.addEventListener('click', e => {
		e.preventDefault()
		const modal = document.querySelector('.modal')
		modal.classList.add('active--modal')
		const overlay = document.querySelector('.overlay')
		overlay.classList.add('active--overlay')
		unlockScroll()
	})
})

if (closeModal) {
	closeModal.addEventListener('click', closeModalWindow)
}

function closeModalWindow() {
	const modal = document.querySelector('.modal')
	if (!modal) return
	modal.classList.remove('active--modal')
	const overlay = document.querySelector('.overlay')
	overlay.classList.remove('active--overlay')
	lockScroll()
}

const reviews = new Swiper('.reviewsSwiper', {
	loop: true,

	slidesPerView: 'auto',
	spaceBetween: 12,

	navigation: {
		nextEl: '.reviews-button-next',
		prevEl: '.reviews-button-prev',
	},

	pagination: {
		el: '.reviews-pagination',
		clickable: true,
	},

	breakpoints: {
		880: {
			slidesPerView: 2,
			spaceBetween: 14,
		},

		1200: {
			slidesPerView: 3,
			spaceBetween: 16,
		},
	},
})

const accordionHeaders = document.querySelectorAll('.accordion__item-header')

accordionHeaders.forEach(header => {
	header.addEventListener('click', () => {
		const parent = header.parentElement
		const isActive = parent.classList.contains('active--accordion')

		document.querySelectorAll('.accordion__item').forEach(item => {
			item.classList.remove('active--accordion')
		})

		if (!isActive) {
			parent.classList.add('active--accordion')
		}
	})
})
