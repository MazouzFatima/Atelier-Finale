
class Personne {
    constructor(nom, prenom, anneeNaissance, rue, ville) {
        this.nom = nom;
        this.prenom = prenom;
        this.anneeNaissance = anneeNaissance;
        this.rue = rue;
        this.ville = ville;
    }

    calculerAge() {
        const anneeActuelle = new Date().getFullYear();
        return anneeActuelle - this.anneeNaissance;
    }

    calculerSalaire() {
        throw new Error("La méthode calculerSalaire() doit être implémentée.");
    }

    toString() {
        return `${this.nom} ${this.prenom}`;
    }
}

class Agent extends Personne {
    constructor(nom, prenom, anneeNaissance, rue, ville, heuresTravaillees, tauxHoraire) {
        super(nom, prenom, anneeNaissance, rue, ville);
        this.heuresTravaillees = heuresTravaillees;
        this.tauxHoraire = tauxHoraire;
    }

    calculerSalaire() {
        return this.heuresTravaillees * this.tauxHoraire;
    }
}

class Cadre extends Personne {
    constructor(nom, prenom, anneeNaissance, rue, ville, salaireFixe, bonus) {
        super(nom, prenom, anneeNaissance, rue, ville);
        this.salaireFixe = salaireFixe;
        this.bonus = bonus;
    }

    calculerSalaire() {
        return this.salaireFixe + this.bonus;
    }
}

class Commercial extends Personne {
    constructor(nom, prenom, anneeNaissance, rue, ville, salaireFixe, chiffreAffaire, commission) {
        super(nom, prenom, anneeNaissance, rue, ville);
        this.salaireFixe = salaireFixe;
        this.chiffreAffaire = chiffreAffaire;
        this.commission = commission;
    }

    calculerSalaire() {
        return this.salaireFixe + (this.chiffreAffaire * this.commission);
    }
}
const ch = document.getElementById('typeE');
const zone = document.getElementById('opt');
const bt = document.getElementById('ajouter');
const employesTableBody = document.getElementById("employesTableBody");


let listeEmployes = [];

ch.addEventListener("change", () => {
    let typeB = ch.value;
    zone.innerHTML = ""; 

    if (typeB === "Agent") {
        zone.innerHTML = ` 
            <div class="sec">
                <label>Heures travaillées :</label>
                <input id="heures" type="number" >
            </div>
            <div class="sec">
                <label>Taux horaire :</label>
                <input id="taux" type="number" >
            </div>`;
    } else if (typeB === "Cadre") {
        zone.innerHTML = ` 
            <div class="sec">
                <label>Salaire Fixe :</label>
                <input id="salaireF" type="number"> 
            </div>
            <div class="sec">
                <label>Bonus :</label>
                <input id="bonus" type="number" >
            </div>`;
    } else if (typeB === "Commercial") {
        zone.innerHTML = ` 
            <div class="sec">
                <label>Salaire Fixe :</label>
                <input id="salaireFixeCom" type="number" >
            </div>
            <div class="sec">
                <label>Chiffre d'Affaire :</label>
                <input id="chiffreAffaire" type="number">
            </div>
            <div class="sec">
                <label>Commission  :</label>
                <input id="commission" type="number" >
            </div>`;
    }
});

function afficherTableau() {
    
    employesTableBody.innerHTML = ""; 

    listeEmployes.forEach(employe => {
        const tr = document.createElement("tr");
        
        tr.innerHTML = `
            <td>${employe.constructor.name}</td>
            <td>${employe.toString()}</td>
            <td>${employe.calculerAge()} ans</td>
            <td>${employe.rue}, ${employe.ville}</td>
            <td>${employe.calculerSalaire().toFixed(2)} DH</td>
        `;
        employesTableBody.appendChild(tr);
    });
}

bt.addEventListener("click", () => {
    
    const nom = document.getElementById("nom")?.value;
    const prenom = document.getElementById("prenom")?.value;
    const annee = Number(document.getElementById("annee")?.value);
    const rue = document.getElementById("rue")?.value;
    const ville = document.getElementById("ville")?.value;
    const typeB = ch.value;

    if (!nom || !prenom || !annee || !rue || !ville || !typeB) {
        alert("Veuillez remplir tous les champs obligatoires.");
        return;
    }

    let nouvelEmploye;
    try {
        if (typeB === "Agent") {
            const heures = Number(document.getElementById("heures").value);
            const taux = Number(document.getElementById("taux").value);
            nouvelEmploye = new Agent(nom, prenom, annee, rue, ville, heures, taux);

        } else if (typeB === "Cadre") {
            const fixe = Number(document.getElementById("salaireF").value);
            const bonus = Number(document.getElementById("bonus").value);
            nouvelEmploye = new Cadre(nom, prenom, annee, rue, ville, fixe, bonus);

        } else if (typeB === "Commercial") {
            const fixe = Number(document.getElementById("salaireFixeCom").value);
            const ca = Number(document.getElementById("chiffreAffaire").value);
            const comm = Number(document.getElementById("commission").value);
            nouvelEmploye = new Commercial(nom, prenom, annee, rue, ville, fixe, ca, comm);
        }

       
        listeEmployes.push(nouvelEmploye);
        afficherTableau();

        document.getElementById("formulaire").reset();
        zone.innerHTML = ""; 

    } catch (error) {
        console.error(error);
        alert("Une erreur est survenue lors de la création.");
    }
});