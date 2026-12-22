// EN — nakładka puli zadań (AUTOGENEROWANE: _dev/narzedzia/en/partie/pula.py zbuduj z partie/pula-*.txt). Nie edytować ręcznie.
Object.assign(window.EN_PULA = window.EN_PULA || {}, {
 "pz-klasy-01": {
  "title": "A dog's card at the animal shelter",
  "sytuacja": "<p>An animal shelter is setting up electronic animal cards. Each dog has a name and an age, and there will be many cards — you need one card template from which a card is made for each dog. To start: <b>Rex, 4 years</b> and <b>Fido, 2 years</b>.</p><p>What will their cards show?</p>",
  "dane": "none — you pass the dogs' data when you create the objects.",
  "odpowiedz": "a line for each dog: name and age + a one-sentence conclusion.",
  "wniosek": "One template produced two cards: Rex (4) and Fido (2) — each remembers its own data.",
  "html": "<p>An animal shelter is setting up electronic animal cards. Each dog has a name and an age, and there will be many cards — you need one card template from which a card is made for each dog. To start: <b>Rex, 4 years</b> and <b>Fido, 2 years</b>.</p><p>What will their cards show?</p><p><b>Data:</b> none — you pass the dogs' data when you create the objects.</p><p><b>Answer:</b> a line for each dog: name and age + a one-sentence conclusion.</p>",
  "starter": "# TODO: template Dog: when created, it saves the name and age in the object (self)\nclass Dog:\n    def __init__(self, name, age):\n        ___\n\n# TODO: create the dogs Rex (4) and Fido (2) and print the name and age of each\n",
  "solution": "class Dog:\n    def __init__(self, name, age):\n        # __init__ runs when the object is created and saves its data\n        self.name = name\n        self.age = age\n\np1 = Dog(\"Rex\", 4)\np2 = Dog(\"Fido\", 2)\nprint(p1.name, p1.age)\nprint(p2.name, p2.age)\n",
  "stopnie": {
   "1": "",
   "2": "# TODO: template Dog: when created, it saves the name and age in the object (self)\nclass Dog:\n    def __init__(self, name, age):\n        ___\n\n# TODO: create the dogs Rex (4) and Fido (2) and print the name and age of each\n",
   "3": "class Dog:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = ___\n\np1 = Dog(\"Rex\", 4)\np2 = Dog(___, ___)\nprint(p1.name, p1.age)\nprint(p2.___, p2.age)\n",
   "4": "class Dog:\n    # __init__ runs when the object is created\n    def __init__(self, name, age):\n        # self.name = save the name IN the object\n        self.___ = name\n        self.age = age\n\n# Dog(...) creates a new object with the given data\np1 = ___(\"Rex\", 4)\np2 = Dog(\"Fido\", 2)\nprint(p1.name, p1.___)\nprint(p2.name, p2.age)\n"
  },
  "wynik": "Rex 4\nFido 2\n"
 },
 "pz-klasy-02": {
  "title": "A rectangular flower bed in the garden",
  "sytuacja": "<p>You are designing flower beds in a garden: each one is a rectangle. For each one you need to know the <b>area</b> (how much soil to buy) and the <b>perimeter</b> (how much edging). The first bed is <b>3 × 5 m</b>.</p><p>How much soil and how much edging do you need?</p>",
  "dane": "none — you pass the sides when you create the object.",
  "odpowiedz": "the area and perimeter of the bed + a one-sentence conclusion.",
  "wniosek": "A 3 × 5 m bed has an area of 15 m² and a perimeter of 16 m — that is how much soil (per m²) and edging to buy.",
  "html": "<p>You are designing flower beds in a garden: each one is a rectangle. For each one you need to know the <b>area</b> (how much soil to buy) and the <b>perimeter</b> (how much edging). The first bed is <b>3 × 5 m</b>.</p><p>How much soil and how much edging do you need?</p><p><b>Data:</b> none — you pass the sides when you create the object.</p><p><b>Answer:</b> the area and perimeter of the bed + a one-sentence conclusion.</p>",
  "starter": "class Rectangle:\n    def __init__(self, a, b):\n        self.a = a\n        self.b = b\n\n    # TODO: method area(self) returns a · b\n\n    # TODO: method perimeter(self) returns 2a + 2b\n\n# TODO: create a 3 × 5 rectangle and print the area and perimeter\nr = ___\n",
  "solution": "class Rectangle:\n    def __init__(self, a, b):\n        self.a = a\n        self.b = b\n\n    def area(self):\n        return self.a * self.b\n\n    def perimeter(self):\n        return 2 * self.a + 2 * self.b\n\nr = Rectangle(3, 5)\nprint(\"Area:\", r.area())\nprint(\"Perimeter:\", r.perimeter())\n",
  "stopnie": {
   "1": "",
   "2": "class Rectangle:\n    def __init__(self, a, b):\n        self.a = a\n        self.b = b\n\n    # TODO: method area(self) returns a · b\n\n    # TODO: method perimeter(self) returns 2a + 2b\n\n# TODO: create a 3 × 5 rectangle and print the area and perimeter\nr = ___\n",
   "3": "class Rectangle:\n    def __init__(self, a, b):\n        self.a = a\n        self.b = b\n\n    def area(self):\n        return ___\n\n    def perimeter(self):\n        return ___\n\nr = Rectangle(3, 5)\nprint(\"Area:\", r.area())\nprint(\"Perimeter:\", ___)\n",
   "4": "class Rectangle:\n    def __init__(self, a, b):\n        self.a = a\n        self.b = b\n\n    # method = a function in a class; it takes the object's data from self\n    def area(self):\n        return self.a * self.___\n\n    def perimeter(self):\n        return 2 * self.a + 2 * self.___\n\nr = Rectangle(3, ___)\n# a method is called with brackets: object.method()\nprint(\"Area:\", r.___())\nprint(\"Perimeter:\", r.perimeter())\n"
  },
  "wynik": "Area: 15\nPerimeter: 16\n"
 },
 "pz-klasy-03": {
  "title": "Rainwater tank",
  "sytuacja": "<p>In the garden there is a rainwater tank with a capacity of <b>200 l</b>; right now it holds <b>60 l</b>. At night there will be rain that adds <b>170 l</b> — but the excess will overflow. In the morning you water the garden, using <b>45 l</b>.</p><p>How much water will be in the tank after the rain, and how much after watering?</p>",
  "dane": "none — you pass the capacity and amounts of water when you create the object and call the methods.",
  "odpowiedz": "the water level after the rain and after watering + a one-sentence conclusion.",
  "wniosek": "After the rain the tank is full (200 l, some water overflowed), and after watering 155 l is left.",
  "html": "<p>In the garden there is a rainwater tank with a capacity of <b>200 l</b>; right now it holds <b>60 l</b>. At night there will be rain that adds <b>170 l</b> — but the excess will overflow. In the morning you water the garden, using <b>45 l</b>.</p><p>How much water will be in the tank after the rain, and how much after watering?</p><p><b>Data:</b> none — you pass the capacity and amounts of water when you create the object and call the methods.</p><p><b>Answer:</b> the water level after the rain and after watering + a one-sentence conclusion.</p>",
  "starter": "class Tank:\n    def __init__(self, capacity, water=0):\n        self.capacity = capacity\n        self.water = water\n\n    # TODO: add_water(self, litres) — adds water, but only up to full capacity\n    def add_water(self, litres):\n        ___\n\n    # TODO: water_garden(self, litres) — takes water out\n\n# TODO: a 200 l tank with 60 l; add 170, print the level; water 45, print the level\n",
  "solution": "class Tank:\n    def __init__(self, capacity, water=0):\n        self.capacity = capacity\n        self.water = water\n\n    def add_water(self, litres):\n        # the excess overflows — the tank holds at most its full capacity\n        self.water = min(self.capacity, self.water + litres)\n\n    def water_garden(self, litres):\n        self.water -= litres\n\nz = Tank(200, 60)\nz.add_water(170)\nprint(\"After the rain:\", z.water, \"l\")\nz.water_garden(45)\nprint(\"After watering:\", z.water, \"l\")\n",
  "stopnie": {
   "1": "",
   "2": "class Tank:\n    def __init__(self, capacity, water=0):\n        self.capacity = capacity\n        self.water = water\n\n    # TODO: add_water(self, litres) — adds water, but only up to full capacity\n    def add_water(self, litres):\n        ___\n\n    # TODO: water_garden(self, litres) — takes water out\n\n# TODO: a 200 l tank with 60 l; add 170, print the level; water 45, print the level\n",
   "3": "class Tank:\n    def __init__(self, capacity, water=0):\n        self.capacity = capacity\n        self.water = water\n\n    def add_water(self, litres):\n        self.water = min(___, self.water + litres)\n\n    def water_garden(self, litres):\n        self.water ___ litres\n\nz = Tank(200, 60)\nz.add_water(170)\nprint(\"After the rain:\", z.water, \"l\")\nz.water_garden(___)\nprint(\"After watering:\", z.water, \"l\")\n",
   "4": "class Tank:\n    # water=0 = default value when you do not give it\n    def __init__(self, capacity, water=0):\n        self.capacity = capacity\n        self.water = ___\n\n    def add_water(self, litres):\n        # min(...) = the smaller of two: a full tank or what there would be after adding\n        self.water = ___(self.capacity, self.water + litres)\n\n    def water_garden(self, litres):\n        # -= = subtract from what is there\n        self.water -= ___\n\nz = Tank(200, ___)\nz.add_water(170)\nprint(\"After the rain:\", z.water, \"l\")\nz.water_garden(45)\nprint(\"After watering:\", z.___, \"l\")\n"
  },
  "wynik": "After the rain: 200 l\nAfter watering: 155 l\n"
 },
 "pz-klasy-04": {
  "title": "A book in the library catalogue",
  "sytuacja": "<p>The school library is moving to a computer catalogue. When the librarian prints a book, she sees a strange text like <code>&lt;Book object at 0x…&gt;</code> instead of the title. It should look nice: <b>'The Doll' (Boleslaw Prus, 1890)</b>. Students also ask how old the book is (counting to the year 2026).</p>",
  "dane": "none — you pass the title, author and year when you create the object.",
  "odpowiedz": "a nice description of the book and the number of years since publication + a one-sentence conclusion.",
  "wniosek": "The book now prints clearly as 'The Doll' (Boleslaw Prus, 1890) and is already 136 years old.",
  "html": "<p>The school library is moving to a computer catalogue. When the librarian prints a book, she sees a strange text like <code>&lt;Book object at 0x…&gt;</code> instead of the title. It should look nice: <b>'The Doll' (Boleslaw Prus, 1890)</b>. Students also ask how old the book is (counting to the year 2026).</p><p><b>Data:</b> none — you pass the title, author and year when you create the object.</p><p><b>Answer:</b> a nice description of the book and the number of years since publication + a one-sentence conclusion.</p>",
  "starter": "class Book:\n    def __init__(self, title, author, year):\n        self.title, self.author, self.year = title, author, year\n\n    # TODO: method __str__(self) returns a description like: 'The Doll' (Boleslaw Prus, 1890)\n    def __str__(self):\n        ___\n\n# TODO: create the book, print it and the number of years from publication to 2026\n",
  "solution": "class Book:\n    def __init__(self, title, author, year):\n        self.title, self.author, self.year = title, author, year\n\n    def __str__(self):\n        # print(object) will call this method and print the returned text\n        return f\"'{self.title}' ({self.author}, {self.year})\"\n\nk = Book(\"The Doll\", \"Boleslaw Prus\", 1890)\nprint(k)\nprint(\"Years since publication:\", 2026 - k.year)\n",
  "stopnie": {
   "1": "",
   "2": "class Book:\n    def __init__(self, title, author, year):\n        self.title, self.author, self.year = title, author, year\n\n    # TODO: method __str__(self) returns a description like: 'The Doll' (Boleslaw Prus, 1890)\n    def __str__(self):\n        ___\n\n# TODO: create the book, print it and the number of years from publication to 2026\n",
   "3": "class Book:\n    def __init__(self, title, author, year):\n        self.title, self.author, self.year = title, author, year\n\n    def __str__(self):\n        return f\"'{self.title}' ({___}, {self.year})\"\n\nk = Book(\"The Doll\", \"Boleslaw Prus\", 1890)\nprint(k)\nprint(\"Years since publication:\", ___)\n",
   "4": "class Book:\n    def __init__(self, title, author, year):\n        self.title, self.author, self.year = title, author, year\n\n    # print(object) will call __str__ and print the returned text\n    def ___(self):\n        return f\"'{self.title}' ({self.author}, {self.___})\"\n\nk = Book(\"The Doll\", \"Boleslaw Prus\", ___)\nprint(k)\nprint(\"Years since publication:\", 2026 - k.___)\n"
  },
  "wynik": "'The Doll' (Boleslaw Prus, 1890)\nYears since publication: 136\n"
 },
 "pz-klasy-05": {
  "title": "Who gets a certificate with distinction?",
  "sytuacja": "<p>The class teacher has three students: <b>Annie (4.8)</b>, <b>Bart (3.9)</b> and <b>Celine (5.2)</b>. A certificate with distinction is given for a mean of at least <b>4.75</b>.</p><p>Who gets a certificate with distinction?</p>",
  "dane": "none — you pass the students' data when you create the objects.",
  "odpowiedz": "for each student: name, mean and True/False \"distinction\" + a one-sentence conclusion.",
  "wniosek": "Annie (4.8) and Celine (5.2) get the distinction; Bart, with a mean of 3.9, fell well short.",
  "html": "<p>The class teacher has three students: <b>Annie (4.8)</b>, <b>Bart (3.9)</b> and <b>Celine (5.2)</b>. A certificate with distinction is given for a mean of at least <b>4.75</b>.</p><p>Who gets a certificate with distinction?</p><p><b>Data:</b> none — you pass the students' data when you create the objects.</p><p><b>Answer:</b> for each student: name, mean and True/False \"distinction\" + a one-sentence conclusion.</p>",
  "starter": "class Student:\n    def __init__(self, name, mean):\n        self.name = name\n        self.mean = mean\n\n    # TODO: has_distinction(self) — True when the mean is at least 4.75\n    def has_distinction(self):\n        ___\n\n# TODO: a list of three students; in a loop print the name, mean and whether there is a distinction\nstudents = ___\n",
  "solution": "class Student:\n    def __init__(self, name, mean):\n        self.name = name\n        self.mean = mean\n\n    def has_distinction(self):\n        return self.mean >= 4.75\n\nstudents = [Student(\"Annie\", 4.8), Student(\"Bart\", 3.9), Student(\"Celine\", 5.2)]\nfor u in students:\n    print(u.name, u.mean, u.has_distinction())\n",
  "stopnie": {
   "1": "",
   "2": "class Student:\n    def __init__(self, name, mean):\n        self.name = name\n        self.mean = mean\n\n    # TODO: has_distinction(self) — True when the mean is at least 4.75\n    def has_distinction(self):\n        ___\n\n# TODO: a list of three students; in a loop print the name, mean and whether there is a distinction\nstudents = ___\n",
   "3": "class Student:\n    def __init__(self, name, mean):\n        self.name = name\n        self.mean = mean\n\n    def has_distinction(self):\n        return ___\n\nstudents = [Student(\"Annie\", 4.8), Student(\"Bart\", 3.9), ___]\nfor u in students:\n    print(u.name, u.mean, ___)\n",
   "4": "class Student:\n    def __init__(self, name, mean):\n        self.name = name\n        self.mean = mean\n\n    def has_distinction(self):\n        # the comparison itself gives True or False\n        return self.mean >= ___\n\n# objects in a list like any other values\nstudents = [Student(\"Annie\", 4.8), Student(\"Bart\", ___), Student(\"Celine\", 5.2)]\nfor u in students:\n    print(u.name, u.___, u.has_distinction())\n"
  },
  "wynik": "Annie 4.8 True\nBart 3.9 False\nCeline 5.2 True\n"
 },
 "pz-klasy-06": {
  "title": "Car prices at a car dealer",
  "sytuacja": "<p>A car dealer shows customers gross prices, but keeps net prices in the system. The VAT rate (<b>23%</b>) is the same for all cars — if it changed, you want to fix it in one place, not for every car.</p><p>What are the gross prices of cars costing <b>50 000</b> and <b>80 000 PLN</b> net?</p>",
  "dane": "none — you pass the net prices when you create the objects.",
  "odpowiedz": "two gross prices without decimal places + a one-sentence conclusion.",
  "wniosek": "The cars cost 61500 and 98400 PLN gross; the VAT rate sits in one place — shared by all cars.",
  "html": "<p>A car dealer shows customers gross prices, but keeps net prices in the system. The VAT rate (<b>23%</b>) is the same for all cars — if it changed, you want to fix it in one place, not for every car.</p><p>What are the gross prices of cars costing <b>50 000</b> and <b>80 000 PLN</b> net?</p><p><b>Data:</b> none — you pass the net prices when you create the objects.</p><p><b>Answer:</b> two gross prices without decimal places + a one-sentence conclusion.</p>",
  "starter": "class Car:\n    # TODO: a shared VAT rate for all cars (written under class, outside __init__)\n    VAT = ___\n\n    def __init__(self, net):\n        self.net = net\n\n    # TODO: gross(self) = net · (1 + VAT)\n\n# TODO: print the gross prices of cars costing 50000 and 80000 PLN net (no decimal places)\n",
  "solution": "class Car:\n    VAT = 0.23                     # shared by all cars\n\n    def __init__(self, net):\n        self.net = net\n\n    def gross(self):\n        return self.net * (1 + Car.VAT)\n\nfor a in [Car(50000), Car(80000)]:\n    print(f\"{a.gross():.0f} PLN\")\n",
  "stopnie": {
   "1": "",
   "2": "class Car:\n    # TODO: a shared VAT rate for all cars (written under class, outside __init__)\n    VAT = ___\n\n    def __init__(self, net):\n        self.net = net\n\n    # TODO: gross(self) = net · (1 + VAT)\n\n# TODO: print the gross prices of cars costing 50000 and 80000 PLN net (no decimal places)\n",
   "3": "class Car:\n    VAT = 0.23\n\n    def __init__(self, net):\n        self.net = net\n\n    def gross(self):\n        return self.net * (1 + ___)\n\nfor a in [Car(50000), Car(80000)]:\n    print(f\"{a.gross():___} PLN\")\n",
   "4": "class Car:\n    # class attribute: one for all objects\n    VAT = ___\n\n    def __init__(self, net):\n        self.net = net\n\n    def gross(self):\n        # we reach a class attribute through the class name: Car.VAT\n        return self.net * (1 + Car.___)\n\nfor a in [Car(50000), Car(___)]:\n    # :.0f = no decimal places\n    print(f\"{a.___():.0f} PLN\")\n"
  },
  "wynik": "61500 PLN\n98400 PLN\n"
 },
 "pz-klasy-07": {
  "title": "Animals in a children's game",
  "sytuacja": "<p>You are making a game for children: every animal introduces itself — \"I am Rex and I say: woof\". The shared part (name, introducing itself) is the same for all animals, only the sound differs. You do not want to write the same code for every species.</p><p>What will Rex the dog and Whiskers the cat say?</p>",
  "dane": "none — you pass the names when you create the objects.",
  "odpowiedz": "two lines with the introductions + a one-sentence conclusion.",
  "wniosek": "Rex says \"woof\", and Whiskers says \"meow\"; I wrote the way of introducing once, in the general class Animal.",
  "html": "<p>You are making a game for children: every animal introduces itself — \"I am Rex and I say: woof\". The shared part (name, introducing itself) is the same for all animals, only the sound differs. You do not want to write the same code for every species.</p><p>What will Rex the dog and Whiskers the cat say?</p><p><b>Data:</b> none — you pass the names when you create the objects.</p><p><b>Answer:</b> two lines with the introductions + a one-sentence conclusion.</p>",
  "starter": "class Animal:\n    def __init__(self, name):\n        self.name = name\n\n    def introduce(self):\n        return f\"I am {self.name} and I say: {self.sound()}\"\n\n# TODO: Dog inherits from Animal; its sound(self) returns \"woof\"\nclass Dog(Animal):\n    ___\n\n# TODO: Cat inherits from Animal; its sound(self) returns \"meow\"\n\n# TODO: create the dog Rex and the cat Whiskers and print introduce() for both\n",
  "solution": "class Animal:\n    def __init__(self, name):\n        self.name = name\n\n    def introduce(self):\n        return f\"I am {self.name} and I say: {self.sound()}\"\n\nclass Dog(Animal):\n    def sound(self):\n        return \"woof\"\n\nclass Cat(Animal):\n    def sound(self):\n        return \"meow\"\n\nfor z in [Dog(\"Rex\"), Cat(\"Whiskers\")]:\n    print(z.introduce())\n",
  "stopnie": {
   "1": "",
   "2": "class Animal:\n    def __init__(self, name):\n        self.name = name\n\n    def introduce(self):\n        return f\"I am {self.name} and I say: {self.sound()}\"\n\n# TODO: Dog inherits from Animal; its sound(self) returns \"woof\"\nclass Dog(Animal):\n    ___\n\n# TODO: Cat inherits from Animal; its sound(self) returns \"meow\"\n\n# TODO: create the dog Rex and the cat Whiskers and print introduce() for both\n",
   "3": "class Animal:\n    def __init__(self, name):\n        self.name = name\n\n    def introduce(self):\n        return f\"I am {self.name} and I say: {self.sound()}\"\n\nclass Dog(Animal):\n    def sound(self):\n        return \"woof\"\n\nclass Cat(___):\n    def sound(self):\n        return ___\n\nfor z in [Dog(\"Rex\"), Cat(\"Whiskers\")]:\n    print(z.___())\n",
   "4": "class Animal:\n    def __init__(self, name):\n        self.name = name\n\n    # shared by all; the sound comes from the class of the specific animal\n    def introduce(self):\n        return f\"I am {self.name} and I say: {self.sound()}\"\n\n# Dog(Animal) = Dog inherits everything from Animal\nclass Dog(___):\n    def sound(self):\n        return \"woof\"\n\nclass Cat(Animal):\n    def ___(self):\n        return \"meow\"\n\nfor z in [Dog(\"Rex\"), ___(\"Whiskers\")]:\n    print(z.introduce())\n"
  },
  "wynik": "I am Rex and I say: woof\nI am Whiskers and I say: meow\n"
 },
 "pz-klasy-08": {
  "title": "A manager's yearly earnings",
  "sytuacja": "<p>HR computes yearly earnings: an employee gets the salary × 12, and a manager the same, plus a yearly bonus. Ola earns <b>6000 PLN</b> a month, the manager Jan <b>9000 PLN</b> and has a <b>15 000 PLN</b> bonus. The manager's code should use what the regular employee already has — without rewriting it.</p><p>How much will each of them earn in a year?</p>",
  "dane": "none — you pass the data when you create the objects.",
  "odpowiedz": "the yearly earnings of Ola and Jan + a one-sentence conclusion.",
  "wniosek": "Ola will earn 72000 PLN a year, and Jan 123000 PLN — of which the bonus is 15 000 PLN.",
  "html": "<p>HR computes yearly earnings: an employee gets the salary × 12, and a manager the same, plus a yearly bonus. Ola earns <b>6000 PLN</b> a month, the manager Jan <b>9000 PLN</b> and has a <b>15 000 PLN</b> bonus. The manager's code should use what the regular employee already has — without rewriting it.</p><p>How much will each of them earn in a year?</p><p><b>Data:</b> none — you pass the data when you create the objects.</p><p><b>Answer:</b> the yearly earnings of Ola and Jan + a one-sentence conclusion.</p>",
  "starter": "class Employee:\n    def __init__(self, name, salary):\n        self.name = name\n        self.salary = salary\n\n    def yearly(self):\n        return self.salary * 12\n\n# TODO: Manager inherits from Employee; in __init__ call the parent's __init__\n#   (super()) and add the bonus; yearly() = the parent's yearly + bonus\nclass Manager(Employee):\n    ___\n\n# TODO: print the yearly earnings of Ola (6000) and Jan (9000, bonus 15000)\n",
  "solution": "class Employee:\n    def __init__(self, name, salary):\n        self.name = name\n        self.salary = salary\n\n    def yearly(self):\n        return self.salary * 12\n\nclass Manager(Employee):\n    def __init__(self, name, salary, bonus):\n        super().__init__(name, salary)      # shared part from the parent\n        self.bonus = bonus\n\n    def yearly(self):\n        return super().yearly() + self.bonus\n\nprint(Employee(\"Ola\", 6000).yearly())\nprint(Manager(\"Jan\", 9000, 15000).yearly())\n",
  "stopnie": {
   "1": "",
   "2": "class Employee:\n    def __init__(self, name, salary):\n        self.name = name\n        self.salary = salary\n\n    def yearly(self):\n        return self.salary * 12\n\n# TODO: Manager inherits from Employee; in __init__ call the parent's __init__\n#   (super()) and add the bonus; yearly() = the parent's yearly + bonus\nclass Manager(Employee):\n    ___\n\n# TODO: print the yearly earnings of Ola (6000) and Jan (9000, bonus 15000)\n",
   "3": "class Employee:\n    def __init__(self, name, salary):\n        self.name = name\n        self.salary = salary\n\n    def yearly(self):\n        return self.salary * 12\n\nclass Manager(Employee):\n    def __init__(self, name, salary, bonus):\n        super().__init__(___, ___)\n        self.bonus = bonus\n\n    def yearly(self):\n        return ___ + self.bonus\n\nprint(Employee(\"Ola\", 6000).yearly())\nprint(Manager(\"Jan\", 9000, 15000).yearly())\n",
   "4": "class Employee:\n    def __init__(self, name, salary):\n        self.name = name\n        self.salary = salary\n\n    def yearly(self):\n        return self.salary * ___\n\nclass Manager(Employee):\n    def __init__(self, name, salary, bonus):\n        # super() = the \"parent\" — its __init__ saves the name and salary\n        ___().__init__(name, salary)\n        self.bonus = bonus\n\n    def yearly(self):\n        # the parent's yearly (salary × 12) plus the bonus\n        return super().___() + self.bonus\n\nprint(Employee(\"Ola\", 6000).yearly())\nprint(Manager(\"Jan\", 9000, ___).yearly())\n"
  },
  "wynik": "72000\n123000\n"
 },
 "pz-klasy-09": {
  "title": "A thermometer that showed -300°C",
  "sytuacja": "<p>A lab sensor sent two measurements: <b>21.5°C</b> and <b>-300°C</b>. The second one is impossible — nothing can be colder than absolute zero (<b>-273.15°C</b>). The measurement object should reject such a value straight away instead of computing with it further.</p><p>How many kelvins is that (°C + 273.15), and what happens to the wrong measurement?</p>",
  "dane": "none — you pass the temperatures when you create the objects.",
  "odpowiedz": "the kelvins for the correct measurement (2 decimal places) and the error message for the wrong one + a one-sentence conclusion.",
  "wniosek": "21.5°C is 294.65 K, and the -300°C measurement was rejected already at creation — \"below absolute zero\".",
  "html": "<p>A lab sensor sent two measurements: <b>21.5°C</b> and <b>-300°C</b>. The second one is impossible — nothing can be colder than absolute zero (<b>-273.15°C</b>). The measurement object should reject such a value straight away instead of computing with it further.</p><p>How many kelvins is that (°C + 273.15), and what happens to the wrong measurement?</p><p><b>Data:</b> none — you pass the temperatures when you create the objects.</p><p><b>Answer:</b> the kelvins for the correct measurement (2 decimal places) and the error message for the wrong one + a one-sentence conclusion.</p>",
  "starter": "class Measurement:\n    # TODO: in __init__: for a temperature below -273.15 raise ValueError, otherwise save it\n    def __init__(self, degrees):\n        ___\n\n    # TODO: to_kelvin(self) = degrees + 273.15\n\n# TODO: for 21.5 and -300 try to create a measurement and print the kelvins; on error — a message\n",
  "solution": "class Measurement:\n    def __init__(self, degrees):\n        if degrees < -273.15:\n            raise ValueError(\"below absolute zero\")\n        self.degrees = degrees\n\n    def to_kelvin(self):\n        return self.degrees + 273.15\n\nfor s in [21.5, -300]:\n    try:\n        print(f\"{Measurement(s).to_kelvin():.2f} K\")\n    except ValueError as e:\n        print(\"Error:\", e)\n",
  "stopnie": {
   "1": "",
   "2": "class Measurement:\n    # TODO: in __init__: for a temperature below -273.15 raise ValueError, otherwise save it\n    def __init__(self, degrees):\n        ___\n\n    # TODO: to_kelvin(self) = degrees + 273.15\n\n# TODO: for 21.5 and -300 try to create a measurement and print the kelvins; on error — a message\n",
   "3": "class Measurement:\n    def __init__(self, degrees):\n        if degrees < -273.15:\n            raise ___(\"below absolute zero\")\n        self.degrees = degrees\n\n    def to_kelvin(self):\n        return ___\n\nfor s in [21.5, -300]:\n    try:\n        print(f\"{Measurement(s).to_kelvin():.2f} K\")\n    except ValueError as e:\n        print(\"Error:\", ___)\n",
   "4": "class Measurement:\n    def __init__(self, degrees):\n        # check BEFORE saving the data\n        if degrees < ___:\n            raise ValueError(\"below absolute zero\")\n        self.degrees = degrees\n\n    def to_kelvin(self):\n        return self.degrees + ___\n\nfor s in [21.5, -300]:\n    try:\n        print(f\"{Measurement(s).___():.2f} K\")\n    except ___ as e:\n        print(\"Error:\", e)\n"
  },
  "wynik": "294.65 K\nError: below absolute zero\n"
 },
 "pz-klasy-10": {
  "title": "A basket in an online shop",
  "sytuacja": "<p>You are building a basket for an online shop. The customer adds: <b>bread 4.50 PLN × 2</b>, <b>cheese 18 PLN × 1</b> and <b>juice 6.20 PLN × 3</b>. The basket should remember the items, compute the total and say how many units are inside.</p><p>How much will the customer pay and how many units are in the basket?</p>",
  "dane": "none — you add the products with the basket's method.",
  "odpowiedz": "the total with two decimal places and the number of units + a one-sentence conclusion.",
  "wniosek": "There are 6 units in the basket for 45.60 PLN.",
  "html": "<p>You are building a basket for an online shop. The customer adds: <b>bread 4.50 PLN × 2</b>, <b>cheese 18 PLN × 1</b> and <b>juice 6.20 PLN × 3</b>. The basket should remember the items, compute the total and say how many units are inside.</p><p>How much will the customer pay and how many units are in the basket?</p><p><b>Data:</b> none — you add the products with the basket's method.</p><p><b>Answer:</b> the total with two decimal places and the number of units + a one-sentence conclusion.</p>",
  "starter": "class Basket:\n    def __init__(self):\n        self.items = []\n\n    # TODO: add(self, name, price, qty=1) — append the tuple (name, price, qty) to the list of items\n    def add(self, name, price, qty=1):\n        ___\n\n    # TODO: total(self) — the total amount (price × qty for each item)\n\n    # TODO: __len__(self) — the number of units (then len(basket) works)\n\n# TODO: add three products and print the total (with two decimals) and the number of units\n",
  "solution": "class Basket:\n    def __init__(self):\n        self.items = []\n\n    def add(self, name, price, qty=1):\n        self.items.append((name, price, qty))\n\n    def total(self):\n        return sum(c * i for _, c, i in self.items)\n\n    def __len__(self):\n        return sum(i for _, _, i in self.items)\n\nk = Basket()\nk.add(\"bread\", 4.5, 2)\nk.add(\"cheese\", 18)\nk.add(\"juice\", 6.2, 3)\nprint(f\"Total: {k.total():.2f} PLN\")\nprint(\"Units:\", len(k))\n",
  "stopnie": {
   "1": "",
   "2": "class Basket:\n    def __init__(self):\n        self.items = []\n\n    # TODO: add(self, name, price, qty=1) — append the tuple (name, price, qty) to the list of items\n    def add(self, name, price, qty=1):\n        ___\n\n    # TODO: total(self) — the total amount (price × qty for each item)\n\n    # TODO: __len__(self) — the number of units (then len(basket) works)\n\n# TODO: add three products and print the total (with two decimals) and the number of units\n",
   "3": "class Basket:\n    def __init__(self):\n        self.items = []\n\n    def add(self, name, price, qty=1):\n        self.items.append((name, price, qty))\n\n    def total(self):\n        return sum(___ for _, c, i in self.items)\n\n    def __len__(self):\n        return sum(___ for _, _, i in self.items)\n\nk = Basket()\nk.add(\"bread\", 4.5, 2)\nk.add(\"cheese\", 18)\nk.add(___, ___, ___)\nprint(f\"Total: {k.total():.2f} PLN\")\nprint(\"Units:\", len(k))\n",
   "4": "class Basket:\n    def __init__(self):\n        # an empty list for items — each basket has its own\n        self.items = ___\n\n    def add(self, name, price, qty=1):\n        self.items.append((name, price, ___))\n\n    def total(self):\n        # _ = name (not needed), c = price, i = qty\n        return sum(c * i for _, c, i in self.___)\n\n    # __len__ makes len(basket) work\n    def ___(self):\n        return sum(i for _, _, i in self.items)\n\nk = Basket()\nk.add(\"bread\", 4.5, 2)\nk.add(\"cheese\", 18)\nk.add(\"juice\", 6.2, 3)\nprint(f\"Total: {k.total():.2f} PLN\")\nprint(\"Units:\", ___(k))\n"
  },
  "wynik": "Total: 45.60 PLN\nUnits: 6\n"
 },
 "pz-klasy-11": {
  "title": "Consecutive order numbers",
  "sytuacja": "<p>Every new order in the shop should get the next number: #1, #2, #3… The number should be given automatically when the order is created — nobody wants to keep track of it by hand. Today orders came in for <b>120, 45 and 300 PLN</b>.</p><p>What numbers did they get and how many orders are there in total?</p>",
  "dane": "none — you pass the amounts when you create the objects.",
  "odpowiedz": "the number and amount of each order and the total count + a one-sentence conclusion.",
  "wniosek": "The orders got the numbers #1 to #3 by themselves, in the order of creation; there are 3 in total.",
  "html": "<p>Every new order in the shop should get the next number: #1, #2, #3… The number should be given automatically when the order is created — nobody wants to keep track of it by hand. Today orders came in for <b>120, 45 and 300 PLN</b>.</p><p>What numbers did they get and how many orders are there in total?</p><p><b>Data:</b> none — you pass the amounts when you create the objects.</p><p><b>Answer:</b> the number and amount of each order and the total count + a one-sentence conclusion.</p>",
  "starter": "class Order:\n    # TODO: a shared counter for all orders (class attribute), 0 at the start\n    counter = ___\n\n    # TODO: in __init__: increase the shared counter, save number = counter and the amount\n    def __init__(self, amount):\n        ___\n\n# TODO: create orders for 120, 45 and 300 PLN; print the number and amount of each and the total count\n",
  "solution": "class Order:\n    counter = 0\n\n    def __init__(self, amount):\n        Order.counter += 1\n        self.number = Order.counter\n        self.amount = amount\n\norders = [Order(k) for k in [120, 45, 300]]\nfor z in orders:\n    print(f\"#{z.number}: {z.amount} PLN\")\nprint(\"Total:\", Order.counter)\n",
  "stopnie": {
   "1": "",
   "2": "class Order:\n    # TODO: a shared counter for all orders (class attribute), 0 at the start\n    counter = ___\n\n    # TODO: in __init__: increase the shared counter, save number = counter and the amount\n    def __init__(self, amount):\n        ___\n\n# TODO: create orders for 120, 45 and 300 PLN; print the number and amount of each and the total count\n",
   "3": "class Order:\n    counter = 0\n\n    def __init__(self, amount):\n        Order.counter += 1\n        self.number = ___\n        self.amount = amount\n\norders = [Order(k) for k in [120, 45, 300]]\nfor z in orders:\n    print(f\"#{z.number}: {___} PLN\")\nprint(\"Total:\", ___)\n",
   "4": "class Order:\n    counter = 0\n\n    def __init__(self, amount):\n        # class counter — shared, so it grows with every new order\n        Order.counter += ___\n        self.number = Order.counter\n        self.amount = ___\n\norders = [Order(k) for k in [120, 45, 300]]\nfor z in orders:\n    print(f\"#{z.___}: {z.amount} PLN\")\nprint(\"Total:\", Order.___)\n"
  },
  "wynik": "#1: 120 PLN\n#2: 45 PLN\n#3: 300 PLN\nTotal: 3\n"
 },
 "pz-klasy-12": {
  "title": "Vectors in a computer game",
  "sytuacja": "<p>In a game a ship has a velocity stored as the vector <b>(3, 4)</b>, and the wind pushes it with the vector <b>(1, -2)</b>. You want to simply write <code>a + b</code> and <code>a * 2</code> (booster), like with numbers, and know the length of the vector (the ship's speed).</p><p>What is the resulting vector, the vector with the booster, and how fast does the ship fly?</p>",
  "dane": "none — you pass the coordinates when you create the objects; length = √(x² + y²).",
  "odpowiedz": "a + b, a * 2 and the length of a + a one-sentence conclusion.",
  "wniosek": "With the wind the ship flies along Vector(4, 2), with the booster Vector(6, 8), and its speed is 5.0.",
  "html": "<p>In a game a ship has a velocity stored as the vector <b>(3, 4)</b>, and the wind pushes it with the vector <b>(1, -2)</b>. You want to simply write <code>a + b</code> and <code>a * 2</code> (booster), like with numbers, and know the length of the vector (the ship's speed).</p><p>What is the resulting vector, the vector with the booster, and how fast does the ship fly?</p><p><b>Data:</b> none — you pass the coordinates when you create the objects; length = √(x² + y²).</p><p><b>Answer:</b> a + b, a * 2 and the length of a + a one-sentence conclusion.</p>",
  "starter": "class Vector:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\n    def __repr__(self):\n        return f\"Vector({self.x}, {self.y})\"\n\n    # TODO: __add__(self, other) — a new Vector with the sum of coordinates (then a + b works)\n    def __add__(self, other):\n        ___\n\n    # TODO: __mul__(self, k) — a new Vector with coordinates times k (then a * 2 works)\n\n    # TODO: length(self) = square root of (x² + y²)\n\na, b = Vector(3, 4), Vector(1, -2)\n# TODO: print a + b, a * 2 and the length of a\n",
  "solution": "class Vector:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\n    def __repr__(self):\n        return f\"Vector({self.x}, {self.y})\"\n\n    def __add__(self, other):\n        return Vector(self.x + other.x, self.y + other.y)\n\n    def __mul__(self, k):\n        return Vector(self.x * k, self.y * k)\n\n    def length(self):\n        return (self.x ** 2 + self.y ** 2) ** 0.5\n\na, b = Vector(3, 4), Vector(1, -2)\nprint(a + b)\nprint(a * 2)\nprint(a.length())\n",
  "stopnie": {
   "1": "",
   "2": "class Vector:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\n    def __repr__(self):\n        return f\"Vector({self.x}, {self.y})\"\n\n    # TODO: __add__(self, other) — a new Vector with the sum of coordinates (then a + b works)\n    def __add__(self, other):\n        ___\n\n    # TODO: __mul__(self, k) — a new Vector with coordinates times k (then a * 2 works)\n\n    # TODO: length(self) = square root of (x² + y²)\n\na, b = Vector(3, 4), Vector(1, -2)\n# TODO: print a + b, a * 2 and the length of a\n",
   "3": "class Vector:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\n    def __repr__(self):\n        return f\"Vector({self.x}, {self.y})\"\n\n    def __add__(self, other):\n        return Vector(self.x + other.x, ___)\n\n    def __mul__(self, k):\n        return Vector(___, ___)\n\n    def length(self):\n        return ___\n\na, b = Vector(3, 4), Vector(1, -2)\nprint(a + b)\nprint(a * 2)\nprint(a.length())\n",
   "4": "class Vector:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\n    def __repr__(self):\n        return f\"Vector({self.x}, {self.y})\"\n\n    # __add__ = what the + sign should do\n    def __add__(self, other):\n        return Vector(self.x + other.x, self.y + other.___)\n\n    # __mul__ = what the * sign should do\n    def ___(self, k):\n        return Vector(self.x * k, self.y * k)\n\n    def length(self):\n        # ** 0.5 = square root\n        return (self.x ** 2 + self.y ** 2) ** ___\n\na, b = Vector(3, 4), Vector(1, -2)\nprint(a ___ b)\nprint(a * 2)\nprint(a.length())\n"
  },
  "wynik": "Vector(4, 2)\nVector(6, 8)\n5.0\n"
 },
 "pz-klasy-13": {
  "title": "The simplest flat price estimator",
  "sytuacja": "<p>An estate agent knows the sizes and prices of 5 sold flats. He wants a simple \"model\": first it <b>learns</b> the mean price per metre (sum of prices / sum of sizes), and then it <b>predicts</b> the price for new flats — just like models in ML libraries do (fit, then predict).</p><p>How will it price flats of <b>40 m²</b> and <b>70 m²</b>?</p>",
  "dane": "the lists <code>X</code> (sizes) and <code>y</code> (prices in thousand PLN) in the starter code.",
  "odpowiedz": "the rate per m² (2 decimal places) and a list of two estimates (1 place) + a one-sentence conclusion.",
  "wniosek": "The model learned a rate of 9.24 thousand PLN/m² and prices 40 m² at 369.5 thousand, and 70 m² at 646.6 thousand PLN.",
  "html": "<p>An estate agent knows the sizes and prices of 5 sold flats. He wants a simple \"model\": first it <b>learns</b> the mean price per metre (sum of prices / sum of sizes), and then it <b>predicts</b> the price for new flats — just like models in ML libraries do (fit, then predict).</p><p>How will it price flats of <b>40 m²</b> and <b>70 m²</b>?</p><p><b>Data:</b> the lists <code>X</code> (sizes) and <code>y</code> (prices in thousand PLN) in the starter code.</p><p><b>Answer:</b> the rate per m² (2 decimal places) and a list of two estimates (1 place) + a one-sentence conclusion.</p>",
  "starter": "X = [30, 45, 52, 60, 75]\ny = [300, 410, 480, 540, 690]\n\nclass PricePerMetreModel:\n    # TODO: fit(self, X, y): compute rate = sum of prices / sum of sizes, save it in self.rate, return self\n    def fit(self, X, y):\n        ___\n\n    # TODO: predict(self, X): a list of predictions = size × rate\n\n# TODO: train the model, print the rate and the estimates for 40 and 70 m² (1 decimal place)\n",
  "solution": "X = [30, 45, 52, 60, 75]\ny = [300, 410, 480, 540, 690]\n\nclass PricePerMetreModel:\n    def fit(self, X, y):\n        self.rate = sum(y) / sum(X)    # \"learning\" = computing the rate\n        return self\n\n    def predict(self, X):\n        return [x * self.rate for x in X]\n\nm = PricePerMetreModel().fit(X, y)\nprint(f\"Rate: {m.rate:.2f} thousand PLN/m²\")\nprint([round(p, 1) for p in m.predict([40, 70])])\n",
  "stopnie": {
   "1": "X = [30, 45, 52, 60, 75]\ny = [300, 410, 480, 540, 690]\n\n",
   "2": "X = [30, 45, 52, 60, 75]\ny = [300, 410, 480, 540, 690]\n\nclass PricePerMetreModel:\n    # TODO: fit(self, X, y): compute rate = sum of prices / sum of sizes, save it in self.rate, return self\n    def fit(self, X, y):\n        ___\n\n    # TODO: predict(self, X): a list of predictions = size × rate\n\n# TODO: train the model, print the rate and the estimates for 40 and 70 m² (1 decimal place)\n",
   "3": "X = [30, 45, 52, 60, 75]\ny = [300, 410, 480, 540, 690]\n\nclass PricePerMetreModel:\n    def fit(self, X, y):\n        self.rate = ___\n        return self\n\n    def predict(self, X):\n        return [___ for x in X]\n\nm = PricePerMetreModel().fit(X, y)\nprint(f\"Rate: {m.rate:.2f} thousand PLN/m²\")\nprint([round(p, 1) for p in m.predict([___, ___])])\n",
   "4": "X = [30, 45, 52, 60, 75]\ny = [300, 410, 480, 540, 690]\n\nclass PricePerMetreModel:\n    def fit(self, X, y):\n        # \"learning\" = computing the rate per metre\n        self.rate = sum(y) / ___(X)\n        # returning self lets you write Model().fit(...) in one line\n        return ___\n\n    def predict(self, X):\n        return [x * self.___ for x in X]\n\nm = PricePerMetreModel().fit(X, y)\nprint(f\"Rate: {m.rate:.2f} thousand PLN/m²\")\nprint([round(p, 1) for p in m.___([40, 70])])\n"
  },
  "wynik": "Rate: 9.24 thousand PLN/m²\n[369.5, 646.6]\n"
 },
 "pz-klasy-14": {
  "title": "Which job offer is the best?",
  "sytuacja": "<p>You have three job offers: <b>Alfa</b> (7200 PLN, 40 min commute), <b>Beta</b> (7200 PLN, 15 min) and <b>Gamma</b> (8100 PLN, 55 min). For you the salary matters more; with equal salary the shorter commute wins. You want normal sorting and <code>max</code> to work on offers by this rule.</p><p>How will the offers line up from the worst, and which one wins?</p>",
  "dane": "none — you create the offers in the code (company, salary, commute in min).",
  "odpowiedz": "the offers from the worst and the best offer + a one-sentence conclusion.",
  "wniosek": "Order from the worst: Alfa, Beta, Gamma — Gamma wins thanks to the higher salary, despite the longest commute; Beta beats Alfa with a shorter commute.",
  "html": "<p>You have three job offers: <b>Alfa</b> (7200 PLN, 40 min commute), <b>Beta</b> (7200 PLN, 15 min) and <b>Gamma</b> (8100 PLN, 55 min). For you the salary matters more; with equal salary the shorter commute wins. You want normal sorting and <code>max</code> to work on offers by this rule.</p><p>How will the offers line up from the worst, and which one wins?</p><p><b>Data:</b> none — you create the offers in the code (company, salary, commute in min).</p><p><b>Answer:</b> the offers from the worst and the best offer + a one-sentence conclusion.</p>",
  "starter": "class Offer:\n    def __init__(self, company, salary, commute):\n        self.company, self.salary, self.commute = company, salary, commute\n\n    def __repr__(self):\n        return self.company\n\n    # TODO: __lt__(self, other) — \"worse\" (smaller): lower salary,\n    #   and with equal salary — longer commute\n    def __lt__(self, other):\n        ___\n\noffers = [Offer(\"Alfa\", 7200, 40), Offer(\"Beta\", 7200, 15), Offer(\"Gamma\", 8100, 55)]\n# TODO: print the offers sorted from the worst and the best offer\n",
  "solution": "class Offer:\n    def __init__(self, company, salary, commute):\n        self.company, self.salary, self.commute = company, salary, commute\n\n    def __repr__(self):\n        return self.company\n\n    def __lt__(self, other):\n        return (self.salary, -self.commute) < (other.salary, -other.commute)\n\noffers = [Offer(\"Alfa\", 7200, 40), Offer(\"Beta\", 7200, 15), Offer(\"Gamma\", 8100, 55)]\nprint(sorted(offers))\nprint(max(offers))\n",
  "stopnie": {
   "1": "",
   "2": "class Offer:\n    def __init__(self, company, salary, commute):\n        self.company, self.salary, self.commute = company, salary, commute\n\n    def __repr__(self):\n        return self.company\n\n    # TODO: __lt__(self, other) — \"worse\" (smaller): lower salary,\n    #   and with equal salary — longer commute\n    def __lt__(self, other):\n        ___\n\noffers = [Offer(\"Alfa\", 7200, 40), Offer(\"Beta\", 7200, 15), Offer(\"Gamma\", 8100, 55)]\n# TODO: print the offers sorted from the worst and the best offer\n",
   "3": "class Offer:\n    def __init__(self, company, salary, commute):\n        self.company, self.salary, self.commute = company, salary, commute\n\n    def __repr__(self):\n        return self.company\n\n    def __lt__(self, other):\n        return (self.salary, ___) < (other.salary, ___)\n\noffers = [Offer(\"Alfa\", 7200, 40), Offer(\"Beta\", 7200, 15), Offer(\"Gamma\", 8100, 55)]\nprint(sorted(offers))\nprint(___(offers))\n",
   "4": "class Offer:\n    def __init__(self, company, salary, commute):\n        self.company, self.salary, self.commute = company, salary, commute\n\n    def __repr__(self):\n        return self.company\n\n    # __lt__ = what \"smaller\" (<) means; tuples are compared from the first element\n    # minus at the commute: a longer commute = a \"smaller\" (worse) offer\n    def __lt__(self, other):\n        return (self.salary, -self.___) < (other.salary, -other.commute)\n\noffers = [Offer(\"Alfa\", 7200, 40), Offer(\"Beta\", 7200, 15), Offer(\"Gamma\", 8100, 55)]\nprint(___(offers))\nprint(max(offers))\n"
  },
  "wynik": "[Alfa, Beta, Gamma]\nGamma\n"
 }
});
