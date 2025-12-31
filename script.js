// Effet machine à écrire sur le sous-titre
const subtitle = document.getElementById("subtitle");
const texts = [
    "Un petit site qui parle de moi"
    ,"Fan de tech et de codage 💻"
    ,"Créateur de SteelOS 🚀"
    ,"Toujours curieux d'apprendre ✨"

];

let index = 0; //index du texte actuel
let charIndex = 0; // position de la lettre dans le texte
let isDeleting = false;
let speed = 110; // vitesse en ms

function typeEffect() {
    let currentText = texts[index];

    if (isDeleting) {
        // efface une lettre
        subtitle.textContent = currentText.substring(0, charIndex--);
    } else {
        // ajoute une lettre 
        subtitle.textContent = currentText.substring(0, charIndex++);
    }

    // si le texte est complètement effacé
    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        speed = 180; // vitesse d'effacement
        setTimeout(()=>{typeEffect()}, 300); // pause avant effacement
        return;
    }
    // si le texte est complètement effacé
    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        index =  (index + 1) % texts.length; // passe au texte suivant
        speed =  130; // vitesse de frappe
    }

    setTimeout(()=>{typeEffect()}, speed);

}

// lancer l'effet
typeEffect();