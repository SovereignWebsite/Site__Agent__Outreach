/* nav.js, with its comments: website/assets/nav.js of github.com/SGit-AI/SGit-AI__Website__Send */
(function () {
    'use strict'
    var nav = document.querySelector('nav.site')
    if (!nav) return
    const route = document.body.dataset.page
    const answer = /^\/answers\/(can-google-read-my-drive|password-on-whatsapp|photo-location|photos-without-losing-quality|send-an-api-key)\/$/.test(route)
    if (route === '/learn/problems/' || answer) {
        const headings = document.querySelectorAll(answer ? 'main h2[id]' : 'main h3[id]')
        const topics = new Set(Array.from(headings, h => '#' + h.id))
        const links = document.querySelectorAll('.sg-lang a[hreflang], footer a[data-other][hreflang]')
        function keepTopic() {
            const topic = topics.has(location.hash) ? location.hash : ''
            links.forEach(a => a.setAttribute('href', a.getAttribute('href').split('#')[0] + topic))
        }
        keepTopic()
        window.addEventListener('hashchange', keepTopic)
        window.addEventListener('pageshow', keepTopic)
    }
    document.querySelectorAll('.sg-lang a[hreflang], a[data-other][hreflang], a[data-lang][hreflang]').forEach(a => a.addEventListener('click', e => {
        if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.target === '_blank') return
        const has = s => document.querySelector(s)
        if (!has('.letter-write-box [data-draft]') && !(has('#result.hidden') &&
            (has('#start-text')?.textLength || has('#secret-text')?.textLength || has('#kept-text:not(.hidden)') || has('#picked:not(.hidden) li')))) return
        const question = 'Changing language will discard your draft. Change language?'
        if (!confirm(globalThis.sgWords?.(question) || question)) e.preventDefault()
    }))
    var toggle = nav.querySelector('.nav-toggle')
    var small = { get matches() { return getComputedStyle(toggle).display !== 'none' } }, finger = window.matchMedia('(hover: none)')
    var groups = [].slice.call(nav.querySelectorAll('.ni-has')), you = nav.querySelector('.ni-you')
    function set(group, open) {
        group.classList.toggle('open', open)
        if (small.matches) group.querySelector('.nl').setAttribute('aria-expanded', open ? 'true' : 'false')
    }
    function menu(open) {
        nav.classList.toggle('open', open)
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false')
    }
    function mark() { groups.forEach(function (g) { if (small.matches) set(g, false); else { g.classList.remove('open'); g.querySelector('.nl').removeAttribute('aria-expanded') } }) }
    var was = small.matches, head = nav.closest('.sg-header')
    function measure() {
        document.documentElement.style.setProperty('--sg-head', head.offsetHeight + 'px')
        if (small.matches !== was) { was = !was; menu(false); mark() }
    }
    mark(); measure()
    if (window.ResizeObserver) { var watch = new ResizeObserver(measure); watch.observe(head); watch.observe(toggle) }
    toggle.addEventListener('click', function () { menu(!nav.classList.contains('open')) })
    document.addEventListener('click', function (event) {
        var link = event.target.closest('nav.site .ni-has > .nl'), group = link && link.parentNode
        groups.forEach(function (g) { if (g !== group && g.classList.contains('open')) set(g, false) })
        if (group && group === you && you.querySelector('[data-identity]')) return menu(false)
        if (group && small.matches) { if (group === you) menu(false); event.preventDefault(); set(group, !group.classList.contains('open')) }
        else if (group && finger.matches && !group.classList.contains('open')) { event.preventDefault(); group.classList.add('open') }
        else if (!event.target.closest('nav.site') || event.target.closest('nav.site a[href*="#"]')) menu(false)
    })
    function shut() { groups.forEach(function (g) { set(g, false) }); menu(false) }
    groups.forEach(function (g) {
        g.addEventListener('mouseenter', function () { g.classList.remove('shut') })
        g.addEventListener('mouseleave', function () { if (!g.contains(document.activeElement)) g.classList.remove('shut') })
    })
    document.addEventListener('focusin', function (event) {
        if (!small.matches) groups.forEach(function (g) {
            if (g.contains(event.target)) return
            set(g, false); g.classList.toggle('shut', g.matches(':hover'))
        })
        else {
            if (you && !you.contains(event.target)) set(you, false)
            if (nav.classList.contains('open') && event.target !== toggle && !event.target.closest('.nav-items')) { menu(false); groups.forEach(function (g) { if (g !== you) set(g, false) }) }
        }
    })
    document.addEventListener('keydown', function (event) {
        if (event.key !== 'Escape') return
        var at = document.activeElement, back = !nav.contains(at) ? null : nav.classList.contains('open') ? toggle : at.closest('.ni-has') && at.closest('.ni-has').querySelector('.nl')
        shut()
        if (back) back.focus()
        if (!small.matches) groups.forEach(function (g) { if (g.matches(':hover, :focus-within')) g.classList.add('shut') })
    })
}())
