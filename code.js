var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Personne = /** @class */ (function () {
    function Personne(nom, prenom, anneeNaissance, rue, ville) {
        this.nom = nom;
        this.prenom = prenom;
        this.anneeNaissance = anneeNaissance;
        this.rue = rue;
        this.ville = ville;
    }
    Personne.prototype.calculerAge = function () {
        return new Date().getFullYear() - this.anneeNaissance;
    };
    Personne.prototype.calculerSalaire = function () {
        throw new Error("calculerSalaire doit être implémentée.");
    };
    Personne.prototype.toString = function () {
        return "".concat(this.nom, " ").concat(this.prenom);
    };
    return Personne;
}());
var Agent = /** @class */ (function (_super) {
    __extends(Agent, _super);
    function Agent(nom, prenom, anneeNaissance, rue, ville, heuresTravaillees, tauxHoraire) {
        var _this = _super.call(this, nom, prenom, anneeNaissance, rue, ville) || this;
        _this.heuresTravaillees = heuresTravaillees;
        _this.tauxHoraire = tauxHoraire;
        return _this;
    }
    Agent.prototype.calculerSalaire = function () {
        return this.heuresTravaillees * this.tauxHoraire;
    };
    return Agent;
}(Personne));
var Cadre = /** @class */ (function (_super) {
    __extends(Cadre, _super);
    function Cadre(nom, prenom, anneeNaissance, rue, ville, salaireFixe, bonus) {
        var _this = _super.call(this, nom, prenom, anneeNaissance, rue, ville) || this;
        _this.salaireFixe = salaireFixe;
        _this.bonus = bonus;
        return _this;
    }
    Cadre.prototype.calculerSalaire = function () {
        return this.salaireFixe + this.bonus;
    };
    return Cadre;
}(Personne));
var Commercial = /** @class */ (function (_super) {
    __extends(Commercial, _super);
    function Commercial(nom, prenom, anneeNaissance, rue, ville, salaireFixe, chiffreAffaire, commission) {
        var _this = _super.call(this, nom, prenom, anneeNaissance, rue, ville) || this;
        _this.salaireFixe = salaireFixe;
        _this.chiffreAffaire = chiffreAffaire;
        _this.commission = commission;
        return _this;
    }
    Commercial.prototype.calculerSalaire = function () {
        return this.salaireFixe + (this.chiffreAffaire * this.commission);
    };
    return Commercial;
}(Personne));
var ch = document.getElementById("typeE");
var zone = document.getElementById("opt");
var bt = document.getElementById("ajouter");
var employesTableBody = document.getElementById("employesTableBody");
var listeEmployes = [];
ch.addEventListener("change", function () {
    var typeB = ch.value;
    zone.innerHTML = "";
    if (typeB === "Agent") {
        zone.innerHTML = "\n        <div class=\"sec\"><label>Heures :</label><input id=\"heures\" type=\"number\"></div>\n        <div class=\"sec\"><label>Taux :</label><input id=\"taux\" type=\"number\"></div>";
    }
    else if (typeB === "Cadre") {
        zone.innerHTML = "\n        <div class=\"sec\"><label>Salaire Fixe :</label><input id=\"salaireF\" type=\"number\"></div>\n        <div class=\"sec\"><label>Bonus :</label><input id=\"bonus\" type=\"number\"></div>";
    }
    else if (typeB === "Commercial") {
        zone.innerHTML = "\n        <div class=\"sec\"><label>Salaire Fixe :</label><input id=\"salaireFixeCom\" type=\"number\"></div>\n        <div class=\"sec\"><label>Chiffre d'Affaire :</label><input id=\"chiffreAffaire\" type=\"number\"></div>\n        <div class=\"sec\"><label>Commission :</label><input id=\"commission\" type=\"number\"></div>";
    }
});
function afficherTableau() {
    employesTableBody.innerHTML = "";
    listeEmployes.forEach(function (emp) {
        var tr = document.createElement("tr");
        tr.innerHTML = "\n            <td>".concat(emp.constructor.name, "</td>\n            <td>").concat(emp.toString(), "</td>\n            <td>").concat(emp.calculerAge(), " ans</td>\n            <td>").concat(emp.rue, ", ").concat(emp.ville, "</td>\n            <td>").concat(emp.calculerSalaire().toFixed(2), " DH</td>\n        ");
        employesTableBody.appendChild(tr);
    });
}
bt.addEventListener("click", function () {
    var nom = document.getElementById("nom").value;
    var prenom = document.getElementById("prenom").value;
    var annee = Number(document.getElementById("annee").value);
    var rue = document.getElementById("rue").value;
    var ville = document.getElementById("ville").value;
    var typeB = ch.value;
    if (!nom || !prenom || !annee || !rue || !ville || !typeB) {
        alert("Veuillez remplir tous les champs.");
        return;
    }
    var emp;
    if (typeB === "Agent") {
        var heures = Number(document.getElementById("heures").value);
        var taux = Number(document.getElementById("taux").value);
        emp = new Agent(nom, prenom, annee, rue, ville, heures, taux);
    }
    else if (typeB === "Cadre") {
        var fixe = Number(document.getElementById("salaireF").value);
        var bonus = Number(document.getElementById("bonus").value);
        emp = new Cadre(nom, prenom, annee, rue, ville, fixe, bonus);
    }
    else {
        var fixe = Number(document.getElementById("salaireFixeCom").value);
        var ca = Number(document.getElementById("chiffreAffaire").value);
        var comm = Number(document.getElementById("commission").value);
        emp = new Commercial(nom, prenom, annee, rue, ville, fixe, ca, comm);
    }
    listeEmployes.push(emp);
    afficherTableau();
    document.getElementById("formulaire").reset();
    zone.innerHTML = "";
});
