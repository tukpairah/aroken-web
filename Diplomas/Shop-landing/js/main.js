(function () {

    const topBar = document.querySelector('.top-bar')
    const topBarClose = document.querySelector('.top-bar__close')

    topBarClose.addEventListener('click', closeTopBar)

    function closeTopBar() {
        topBar.classList.add('top-bar--hidden')
    }

    document.addEventListener('click', burgerInit)

    function burgerInit(e) {

        const burgerIcon = e.target.closest('.burger-icon')
        const burgerNavLink = e.target.closest('.nav__link')

        if (!burgerIcon && !burgerNavLink) return
        if (document.documentElement.clientWidth > 1024) return

        if (!document.body.classList.contains('body--opened-menu')) {
            document.body.classList.add('body--opened-menu')
        } else {
            document.body.classList.remove('body--opened-menu')
        }

    }

    const modal = document.querySelector('.modal')
    const modalButton = document.querySelector('.header__cart')

    modalButton.addEventListener('click', openModal)
    modal.addEventListener('click', closeModal)

    function openModal(e) {
        e.preventDefault()
        document.body.classList.toggle('body--opened-modal')
    }

    function closeModal(e) {
        e.preventDefault()

        const target = e.target

        if (target.closest('.modal__cancel') || target.classList.contains('modal')) {
            document.body.classList.remove('body--opened-modal')
        }

    }

    new Swiper('.reviews__slider', {

        spaceBetween: 20,
        slidesPerView: 1,

        navigation: {
            nextEl: '.reviews__arrow--next',
            prevEl: '.reviews__arrow--prev',
        },

        breakpoints: {
            769: {
                slidesPerView: 2,
            },
            1025: {
                slidesPerView: 3,
            }
        }
    });

}) ()
