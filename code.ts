class Personne {
    nom: string;
    prenom: string;
    anneeNaissance: number;
    rue: string;
    ville: string;

    constructor(nom: string, prenom: string, anneeNaissance: number, rue: string, ville: string) {
        this.nom = nom;
        this.prenom = prenom;
        this.anneeNaissance = anneeNaissance;
        this.rue = rue;
        this.ville = ville;
    }

    calculerAge(): number {
        return new Date().getFullYear() - this.anneeNaissance;
    }

    calculerSalaire(): number {
        throw new Error("calculerSalaire doit être implémentée.");
    }

    toString(): string {
        return `${this.nom} ${this.prenom}`;
    }
}

class Agent extends Personne {
    heuresTravaillees: number;
    tauxHoraire: number;

    constructor(nom: string, prenom: string, anneeNaissance: number, rue: string, ville: string, heuresTravaillees: number, tauxHoraire: number) {
        super(nom, prenom, anneeNaissance, rue, ville);
        this.heuresTravaillees = heuresTravaillees;
        this.tauxHoraire = tauxHoraire;
    }

    calculerSalaire(): number {
        return this.heuresTravaillees * this.tauxHoraire;
    }
}

class Cadre extends Personne {
    salaireFixe: number;
    bonus: number;

    constructor(nom: string, prenom: string, anneeNaissance: number, rue: string, ville: string, salaireFixe: number, bonus: number) {
        super(nom, prenom, anneeNaissance, rue, ville);
        this.salaireFixe = salaireFixe;
        this.bonus = bonus;
    }

    calculerSalaire(): number {
        return this.salaireFixe + this.bonus;
    }
}

class Commercial extends Personne {
    salaireFixe: number;
    chiffreAffaire: number;
    commission: number;

    constructor(nom: string, prenom: string, anneeNaissance: number, rue: string, ville: string, salaireFixe: number, chiffreAffaire: number, commission: number) {
        super(nom, prenom, anneeNaissance, rue, ville);
        this.salaireFixe = salaireFixe;
        this.chiffreAffaire = chiffreAffaire;
       	this.commission = commission;
    }

    calculerSalaire(): number {
        return this.salaireFixe + (this.chiffreAffaire * this.commission);
    }
}

const ch = document.getElementById("typeE") as HTMLSelectElement;
const zone = document.getElementById("opt") as HTMLElement;
const bt = document.getElementById("ajouter") as HTMLButtonElement;
const employesTableBody = document.getElementById("employesTableBody") as HTMLElement;

let listeEmployes: Personne[] = [];

ch.addEventListener("change", () => {
    const typeB = ch.value;
    zone.innerHTML = "";

    if (typeB === "Agent") {
        zone.innerHTML = `
        <div class="sec"><label>Heures :</label><input id="heures" type="number"></div>
        <div class="sec"><label>Taux :</label><input id="taux" type="number"></div>`;
    }
    else if (typeB === "Cadre") {
        zone.innerHTML = `
        <div class="sec"><label>Salaire Fixe :</label><input id="salaireF" type="number"></div>
        <div class="sec"><label>Bonus :</label><input id="bonus" type="number"></div>`;
    }
    else if (typeB === "Commercial") {
        zone.innerHTML = `
        <div class="sec"><label>Salaire Fixe :</label><input id="salaireFixeCom" type="number"></div>
        <div class="sec"><label>Chiffre d'Affaire :</label><input id="chiffreAffaire" type="number"></div>
        <div class="sec"><label>Commission :</label><input id="commission" type="number"></div>`;
    }
});

function afficherTableau() {
    employesTableBody.innerHTML = "";

    listeEmployes.forEach(emp => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${(emp.constructor as any).name}</td>
            <td>${emp.toString()}</td>
            <td>${emp.calculerAge()} ans</td>
            <td>${emp.rue}, ${emp.ville}</td>
            <td>${emp.calculerSalaire().toFixed(2)} DH</td>
        `;
        employesTableBody.appendChild(tr);
    });
}

bt.addEventListener("click", () => {
    const nom = (document.getElementById("nom") as HTMLInputElement).value;
    const prenom = (document.getElementById("prenom") as HTMLInputElement).value;
    const annee = Number((document.getElementById("annee") as HTMLInputElement).value);
    const rue = (document.getElementById("rue") as HTMLInputElement).value;
    const ville = (document.getElementById("ville") as HTMLInputElement).value;
    const typeB = ch.value;

    if (!nom || !prenom || !annee || !rue || !ville || !typeB) {
        alert("Veuillez remplir tous les champs.");
        return;
    }

    let emp: Personne;

    if (typeB === "Agent") {
        const heures = Number((document.getElementById("heures") as HTMLInputElement).value);
        const taux = Number((document.getElementById("taux") as HTMLInputElement).value);
        emp = new Agent(nom, prenom, annee, rue, ville, heures, taux);
    }
    else if (typeB === "Cadre") {
        const fixe = Number((document.getElementById("salaireF") as HTMLInputElement).value);
        const bonus = Number((document.getElementById("bonus") as HTMLInputElement).value);
        emp = new Cadre(nom, prenom, annee, rue, ville, fixe, bonus);
    }
    else {
        const fixe = Number((document.getElementById("salaireFixeCom") as HTMLInputElement).value);
        const ca = Number((document.getElementById("chiffreAffaire") as HTMLInputElement).value);
        const comm = Number((document.getElementById("commission") as HTMLInputElement).value);
        emp = new Commercial(nom, prenom, annee, rue, ville, fixe, ca, comm);
    }

    listeEmployes.push(emp);
    afficherTableau();
    (document.getElementById("formulaire") as HTMLFormElement).reset();
    zone.innerHTML = "";
});
