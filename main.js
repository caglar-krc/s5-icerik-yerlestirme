// bu satırı silmeyin
import { siteContent } from "./content.js";
console.log("Site içeriği", siteContent);

/* Kodlar buradan aşağıya */

const logo = document.getElementById('logo-img')
logo.src = siteContent.images["logo-img"]


const navLink = document.querySelectorAll('nav a')
const navKey = Object.keys(siteContent.nav)

for (let i = 0; i < navLink.length; i++) {
    const key = navKey[i]

    navLink[i].textContent = siteContent.nav[key]

    navLink[i].classList.add('italic');
}






const ctaimg = document.getElementById('cta-img')
ctaimg.src = siteContent.images["cta-img"]

const ctaTittle = document.querySelector('.cta-text h1')
ctaTittle.textContent = siteContent.cta.h1

const ctabutton = document.querySelector('.cta-text button')
ctabutton.textContent = siteContent.cta.button

const middleimg = document.getElementById('middle-img')
middleimg.src = siteContent.images["accent-img"]






const toph4 = document.querySelectorAll('.top-content h4')
const topparagraf = document.querySelectorAll('.top-content p')

toph4[0].textContent = siteContent["top-content"]["left-h4"]
topparagraf[0].textContent = siteContent["top-content"]["left-content"]

toph4[1].textContent = siteContent["top-content"]["right-h4"]
topparagraf[1].textContent = siteContent["top-content"]["right-content"]


const both4 = document.querySelectorAll('.bottom-content h4')
const botparagraf = document.querySelectorAll('.bottom-content p')

both4[0].textContent = siteContent["bottom-content"]["left-h4"]
botparagraf[0].textContent = siteContent["bottom-content"]["left-content"]

both4[1].textContent = siteContent["bottom-content"]["middle-h4"]
botparagraf[1].textContent = siteContent["bottom-content"]["middle-content"]

both4[2].textContent = siteContent["bottom-content"]["right-h4"]
botparagraf[2].textContent = siteContent["bottom-content"]["right-content"]

















const contacttitle = document.querySelectorAll('.contact h4')
const contcontent = document.querySelectorAll('.contact p')

contacttitle[0].textContent = siteContent.contact["contact-h4"]

contcontent[0].textContent = siteContent.contact.address
contcontent[1].textContent = siteContent.contact.phone
contcontent[2].textContent = siteContent.contact.email


const footer = document.querySelector('footer a')

footer.textContent = siteContent.footer.copyright
footer.classList.add('bold')
