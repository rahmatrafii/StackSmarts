export const teknologi = [
    "JavaScript",
    "typeScript",
    "Python",
    "Java",
    "C++",
    "C#",
    "PHP",
    "Ruby",
    "Go",
    "Swift",
    "Kotlin",
    "SQL",
    "HTML & CSS",
    "React",
    "Angular",
    "Vue.js",
    "Node.js",
    "Express.js",
    "Django",
    "Flask",
    "Spring",
    "Laravel",
    "Ruby on Rails",
    "Docker",
    "Flutter"
];

export const level = [
    "pemula",
    "menengah",
    "ahli"
]

export const contohSoal = [
    {
        "question": "Metode mana yang digunakan untuk menambahkan elemen baru ke akhir list di Python?",
        "options": [
            "insert()",
            "append()",
            "add()",
            "extend()"
        ],
        "answer": "append()",
        "explanation": "Metode `append()` digunakan untuk menambahkan satu elemen ke akhir list. Sementara `extend()` digunakan untuk menambahkan elemen dari iterable lain."
    },
    {
        "question": "Operator perbandingan mana yang mengecek apakah dua nilai memiliki tipe dan nilai yang sama persis di JavaScript?",
        "options": [
            "==",
            "===",
            "!==",
            "!="
        ],
        "answer": "===",
        "explanation": "Operator `===` (strict equality) akan mengembalikan `true` jika kedua nilai dan tipe datanya sama. Operator `==` (loose equality) akan melakukan type coercion (konversi tipe) sebelum membandingkan nilainya."
    },
    {
        "question": "Di dalam React, apa nama hook yang digunakan untuk menambahkan state ke komponen fungsional?",
        "options": [
            "useEffect()",
            "useContext()",
            "useReducer()",
            "useState()"
        ],
        "answer": "useState()",
        "explanation": "`useState` adalah hook yang memungkinkan Anda menambahkan state ke komponen fungsional React. Hook lain memiliki fungsi yang berbeda: `useEffect` untuk side effect, `useContext` untuk context, dan `useReducer` untuk state yang lebih kompleks."
    },
    {
        "question": "Mana dari metode HTTP berikut yang biasanya digunakan untuk memperbarui (update) data yang sudah ada di server?",
        "options": [
            "GET",
            "POST",
            "DELETE",
            "PUT"
        ],
        "answer": "PUT",
        "explanation": "Metode `PUT` digunakan untuk memperbarui atau mengganti seluruh resource yang ada. `PATCH` juga digunakan untuk update, tetapi hanya untuk sebagian resource. `POST` untuk membuat resource baru, `GET` untuk mengambil data, dan `DELETE` untuk menghapus."
    },
    {
        "question": "Bagaimana cara mendeklarasikan sebuah variabel yang tidak bisa diubah (immutable) di JavaScript (ES6)?",
        "options": [
            "var",
            "let",
            "const",
            "static"
        ],
        "answer": "const",
        "explanation": "Keyword `const` digunakan untuk mendeklarasikan variabel yang nilainya tidak dapat diubah (reassigned). `let` digunakan untuk variabel yang bisa diubah, dan `var` adalah cara lama mendeklarasikan variabel."
    },
    {
        "question": "Apa nama tipe data di Python yang merupakan koleksi objek yang tidak bisa diubah (immutable) dan diurutkan?",
        "options": [
            "list",
            "set",
            "tuple",
            "dictionary"
        ],
        "answer": "tuple",
        "explanation": "`tuple` adalah tipe data yang tidak bisa diubah (immutable). `list` bisa diubah, `set` tidak terurut, dan `dictionary` adalah pasangan key-value."
    },
]