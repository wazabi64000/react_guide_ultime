export function loadNavbar() {
    if (document.querySelector("nav.navbar")) return;

    document.body.insertAdjacentHTML(
        "afterbegin",
        `
        <nav class="navbar">
            <div class="nav-inner">

                <a href="index.html">Accueil</a><span class="sep">|</span>

                <a href="01-installation.html">01 - Installation & Vite</a><span class="sep">|</span>
                <a href="02-jsx.html">02 - Structure & JSX</a><span class="sep">|</span>
                <a href="03-css-bootstrap.html">03 - CSS & Bootstrap</a><span class="sep">|</span>
                <a href="04-props.html">04 - Props</a><span class="sep">|</span>
                <a href="05-usestate.html">05 - useState</a><span class="sep">|</span>
                <a href="06-useeffect.html">06 - useEffect</a><span class="sep">|</span>
                <a href="07-usecontext.html">07 - useContext</a><span class="sep">|</span>
                <a href="08-forms.html">08 - Formulaires & Validation</a><span class="sep">|</span>
                <a href="09-router.html">09 - Navigation</a><span class="sep">|</span>
                <a href="10-deploiement.html">10 - Déploiement</a>

            </div>
        </nav>
        `
    );
}
