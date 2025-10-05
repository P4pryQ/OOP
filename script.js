//Zadanie 1
console.log("ZADANIE 1:");

class KontoBankowe{
    #amount;

    constructor(initialAmount = 0) {
        this.#amount = initialAmount; 
    }

    deposit(amount)
    {
        if(amount > 0)
        {
            this.#amount += amount;
            console.log(`Wpłacono ${amount}.`);
        }
        else
        {
            console.log(`Kwota wpłaty musi być wieksza niż 0.`)
        }
    }


    withdraw(amount)
    {
        if(amount > this.#amount)
        {
            console.log(`Kwota wypłaty musi być mniejsza niż obecne saldo.`);
        }
        else
        {
            this.#amount -= amount;
            console.log(`Wypłacono ${amount}.`);
        }
    }

    get amount()
    {
        return this.#amount;
    }
}

const konto = new KontoBankowe(0);
konto.deposit(100);
konto.withdraw(220);

//ZADANIE 2
console.log();
console.log("ZADANIE 2:");

class Osoba {
    static przedstaw(imie, nazwisko) {
        if (nazwisko) {
            return `Nazywam się ${imie} ${nazwisko}`;
        } else {
            return `Mam na imię ${imie}`;
        }
    }
}

console.log(Osoba.przedstaw("Jan"));          
console.log(Osoba.przedstaw("Jan", "Kowalski")); 

//ZADANIE 3
console.log();
console.log("ZADANIE 3:");

const Osoba2 = {
    imie: "",
    powitanie() {
        console.log(`Cześć, mam na imię ${this.imie}!`);
    },
    oceny: [],

    dodajOcene(ocena) {
        if (typeof ocena === "number" && ocena >= 0 && ocena <= 6) {
            this.oceny.push(ocena);
        }
        else
        {
            console.log("Oceny muszą być w zakresie 0-6.")
        }
    },

    sredniaOcen() {
        if (this.oceny.length === 0) return 0;

        let suma = 0;
        for (let i = 0; i < this.oceny.length; i++) {
            suma += this.oceny[i];
        }

        return suma / this.oceny.length;
    }
};

const Uczen = Object.create(Osoba2);

Uczen.imie = "Patryk";
Uczen.powitanie();

Uczen.dodajOcene(5);
Uczen.dodajOcene(4);
Uczen.dodajOcene(3);

console.log(`Średnia ocen: ${Uczen.sredniaOcen()}`); 

//ZADANIE 4
console.log();
console.log("ZADANIE 4:");


class SrodekTransportu {
    constructor(nazwa) {
        if (new.target === SrodekTransportu) {
            throw new Error("Nie można tworzyć obiektów klasy abstrakcyjnej SrodekTransportu!");
        }
        this.nazwa = nazwa;
    }

    ruszaj() {
        throw new Error("Metoda 'ruszaj' musi zostać zaimplementowana!");
    }

    info() {
        console.log(`To jest środek transportu: ${this.nazwa}`);
    }
}

class Samolot extends SrodekTransportu {
    constructor(nazwa, IloscPasazerow) {
        super(nazwa);
        this.IloscPasazerow = IloscPasazerow;
    }

    ruszaj() {
        console.log(`${this.nazwa} startuje z pasa startowego z ${this.IloscPasazerow} pasażerami.`);
    }
}

class Auto extends SrodekTransportu {
    constructor(nazwa, marka) {
        super(nazwa);
        this.marka = marka;
    }

    ruszaj() {
        console.log(`${this.nazwa} rusza z miejsca! Marka: ${this.marka}.`);
    }
}

class Lodz extends SrodekTransportu {
    constructor(nazwa, mocSilnika) {
        super(nazwa);
        this.mocSilnika = mocSilnika;
    }

    ruszaj() {
        console.log(`${this.nazwa} z silnikiem ${this.mocSilnika}Km startuje!.`);
    }
}

const boeing = new Samolot("Boeing 747", 300);
boeing.info();   
boeing.ruszaj(); 

const fiat = new Auto("Fiat 500", "Fiat");
fiat.ruszaj();   

const kajak = new Lodz("Banta 460", 60);
kajak.ruszaj();  

//ZADANIE 5
console.log();
console.log("ZADANIE 5:");

class Psowate {
    dajGlos() {
        console.log("Nie ma określonego głosu.");
    }
}

class Szczeniak extends Psowate {
    dajGlos() {
        console.log("Szczeniak: Hau hau!");
    }
}

class Pies extends Psowate {
    dajGlos() {
        console.log("Pies: Woof woof!");
    }
}

class Wilk extends Psowate {
    dajGlos() {
        console.log("Wilk: Auuu!");
    }
}

const szczeniak = new Szczeniak();
const pies = new Pies();
const wilk = new Wilk();

szczeniak.dajGlos(); 
pies.dajGlos();      
wilk.dajGlos();      

//ZADANIE 6
console.log();
console.log("ZADANIE 6");

class Artysta {
    constructor(imie) {
        if (new.target === Artysta) {
            throw new Error("Nie można utworzyć klasy abstrakcyjnej Artysta!");
        }
        this.imie = imie;
    }

    tworzDzielo() {
        throw new Error("Metoda 'tworzDzielo' musi zostać zaimplementowana!");
    }

    kontempluj() {
        throw new Error("Metoda 'kontempluj' musi zostać zaimplementowana!");
    }
}

class Rzezbiarz extends Artysta {
    tworzDzielo() {
        console.log(`${this.imie} rzeźbi dzieło.`);
    }

    kontempluj() {
        console.log(`${this.imie} kontempluje o innych rzezbiarzach.`);
    }
}

class Malarz extends Artysta {
    tworzDzielo() {
        console.log(`${this.imie} maluje obraz.`);
    }

    kontempluj() {
        console.log(`${this.imie} kontempluje o kolorach.`);
    }
}

class Pisarz extends Artysta {
    tworzDzielo() {
        console.log(`${this.imie} pisze wiersz.`);
    }

    kontempluj() {
        console.log(`${this.imie} kontempluje o historii.`);
    }
}

const rzezbiarz = new Rzezbiarz("Michał Anioł");
rzezbiarz.tworzDzielo(); 
rzezbiarz.kontempluj();  

const malarz = new Malarz("Jan Matejko");
malarz.tworzDzielo();   
malarz.kontempluj();    

const pisarz = new Pisarz("Adam Mickiewicz");
pisarz.tworzDzielo();   
pisarz.kontempluj();    

//ZADANIE 7

class Uzytkownik {
    constructor(imie, haslo) {
        this.imie = imie;
        this.haslo = haslo;
    }

    static sprawdzHaslo(haslo) {
        const minLength = 8;
        const hasLitery = /[A-Za-z]/.test(haslo);
        const hasCyfry = /[0-9]/.test(haslo);

        return haslo.length >= minLength && hasLitery && hasCyfry;
    }
}

const listaUzytkownikow = [];

const form = document.getElementById("rejestracjaForm");
const listaUl = document.getElementById("listaUzytkownikow");

function haslo()
{
    const imie = document.getElementById("imie").value.trim();
    const haslo = document.getElementById("haslo").value.trim();

    if (!Uzytkownik.sprawdzHaslo(haslo)) {
        alert("Hasło musi mieć minimum 8 znaków i zawierać litery oraz cyfry!");
        return;
    }

    for (let i = 0; i < listaUzytkownikow.length; i++) {
    if (listaUzytkownikow[i].imie === imie) {
        alert("Użytkownik o takim imieniu już istnieje!");
        return;
        }
    }

    const nowyUzytkownik = new Uzytkownik(imie, haslo);
    listaUzytkownikow.push(nowyUzytkownik);

    const li = document.createElement("li");
    li.textContent = nowyUzytkownik.imie;
    listaUl.appendChild(li);
};

//ZADANIE 8
console.log("ZADANIE 8:");

class KalkulatorProsty {
    static dodaj(a, b) {
        return a + b;
    }

    static odejmij(a, b) {
        return a - b;
    }

    static mnoz(a, b) {
        return a * b;
    }

    static dziel(a, b) {
        if (b === 0) {
            throw new Error("Nie można dzielić przez 0!");
        }
        return a / b;
    }

}

console.log(KalkulatorProsty.dodaj(5, 3));    
console.log(KalkulatorProsty.odejmij(10, 4)); 
console.log(KalkulatorProsty.mnoz(6, 7));     
console.log(KalkulatorProsty.dziel(20, 5));   
