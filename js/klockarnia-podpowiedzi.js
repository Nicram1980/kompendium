// 🧱 KLOCKARNIA — podpowiedzi stopniowane do „Twojej kolei” (tematy) i do wyzwań: 💡 1 → 💡 2 → 👀 pokaż rozwiązanie (pole `rozw`).
// Klucz = id tematu albo wyzwania; każdy język: dwie podpowiedzi, od ogólnej do prawie gotowej. Nowy temat / wyzwanie → dopisz tutaj.
(function () {
  'use strict';
  const K = window.KLOCKARNIA; if (!K) return;
  K.PODP = {
    'def-przepis': { pl: ['Przepis już jest. Potrzebujesz jeszcze jednego <b>użycia</b>.', 'Kliknij w palecie klocek „użyj — wywołaj” i wpisz w nim <code>przywitaj()</code>.'],
      en: ['The recipe is already there. You need one more <b>use</b>.', 'Click the “use — call” block in the palette and type <code>greet()</code> in it.'] },
    'def-parametr': { pl: ['Imię wpisuje się w nawias przy <b>użyciu</b> funkcji, nie w <b>def</b>.', 'Dodaj klocek „użyj” z treścią <code>przywitaj("Zosia")</code> na samym dole.'],
      en: ['The name goes into the brackets when you <b>use</b> the function, not into <b>def</b>.', 'Add a “use” block with <code>greet("Zoe")</code> at the very bottom.'] },
    'def-return': { pl: ['<code>podwoj_print</code> tylko pokazuje wynik. Co trzeba mieć w środku, żeby go <b>oddać</b>?', 'Wyrzuć do kosza <code>print(x * 2)</code> z pierwszej funkcji i włóż tam klocek <b>return</b> z <code>x * 2</code>.'],
      en: ['<code>double_print</code> only shows the result. What must be inside to <b>hand it back</b>?', 'Drop <code>print(x * 2)</code> from the first function into the bin and put a <b>return</b> block with <code>x * 2</code> there.'] },
    'def-dane': { pl: ['Funkcja jest dobra. Zmień tylko <b>dane</b>, które dostaje pętla.', 'W polu klocka <b>for</b> dopisz na końcu listy: <code>[50, 80, 120, 200]</code>.'],
      en: ['The function is fine. Change only the <b>data</b> the loop gets.', 'In the <b>for</b> block field add at the end of the list: <code>[50, 80, 120, 200]</code>.'] },
    'def-pamiec': { pl: ['Funkcja oddaje wynik, ale nikt go nie <b>zapisuje</b>.', 'Zamiast „użyj” postaw klocek „zmienna = …”: po lewej <code>razem</code>, po prawej <code>policz_owoce(2, 3)</code>. Stary klocek wyrzuć.'],
      en: ['The function returns a result, but nobody <b>stores</b> it.', 'Instead of “use” put a “variable = …” block: <code>total</code> on the left, <code>count_fruit(2, 3)</code> on the right. Bin the old block.'] },
    'class-foremka': { pl: ['Ta sama metoda, tylko inny obiekt <b>przed kropką</b>.', 'Dodaj klocek „użyj” z <code>salon.ogrzej(2)</code> — przed klockami <b>print</b>.'],
      en: ['The same method, just a different object <b>before the dot</b>.', 'Add a “use” block with <code>living_room.warm_up(2)</code> — before the <b>print</b> blocks.'] },
    'class-self': { pl: ['Gol dostaje ta drużyna, która stoi <b>przed kropką</b>.', 'Dodaj klocki „użyj” z <code>niebiescy.gol()</code>, aż będą 3 — przed klockami <b>print</b>.'],
      en: ['The goal goes to the team <b>before the dot</b>.', 'Add “use” blocks with <code>blues.goal()</code> until there are 3 — before the <b>print</b> blocks.'] },
    'class-zmienia': { pl: ['Pakowanie to ta sama metoda, tylko z inną rzeczą w nawiasie.', 'Dodaj klocek „użyj” z <code>p.spakuj("jabłko")</code> — przed klockami <b>print</b>.'],
      en: ['Packing is the same method, just with another thing in brackets.', 'Add a “use” block with <code>b.pack("apple")</code> — before the <b>print</b> blocks.'] },
    'class-oddaje': { pl: ['<code>pole()</code> oddaje liczbę, więc można ją od razu pomnożyć.', 'Dodaj klocek <b>print</b> z <code>"dwa boiska:", boisko.pole() * 2</code>.'],
      en: ['<code>area()</code> returns a number, so you can multiply it straight away.', 'Add a <b>print</b> block with <code>"two pitches:", pitch.area() * 2</code>.'] },
    'class-model': { pl: ['Model jest nauczony. Zmień tylko to, o co pytasz w <b>predict</b>.', 'W ostatnim <b>print</b> zamień <code>[[4], [5]]</code> na <code>[[4], [5], [6]]</code>.'],
      en: ['The model is trained. Change only what you ask <b>predict</b> about.', 'In the last <b>print</b> change <code>[[4], [5]]</code> to <code>[[4], [5], [6]]</code>.'] },
    'class-sklearn': { pl: ['Oba modele uczą się z tego samego <code>y</code> — wystarczy zmienić jeden klocek.', 'W klocku <code>y = …</code> wpisz <code>[10, 20, 60]</code>.'],
      en: ['Both models learn from the same <code>y</code> — changing one block is enough.', 'In the <code>y = …</code> block type <code>[10, 20, 60]</code>.'] },
    // wyzwania
    'w-srednia': { pl: ['Najpierw <b>def</b> na górze, a w nim po kolei: start sumy, pętla, return.', 'W środku <b>for</b> stoi tylko <code>suma += x</code>. <b>print</b> zostaje na dole, poza funkcją.'],
      en: ['First <b>def</b> at the top, inside it in order: start the total, the loop, return.', 'Inside <b>for</b> there is only <code>total += x</code>. <b>print</b> stays at the bottom, outside the function.'] },
    'w-rabat': { pl: ['Funkcja na górze, w środku tylko <b>return</b>.', 'Pod funkcją: najpierw <code>do_zaplaty = …</code>, potem <b>print</b>.'],
      en: ['The function at the top, only <b>return</b> inside.', 'Below the function: first <code>to_pay = …</code>, then <b>print</b>.'] },
    'w-odliczanie': { pl: ['<b>for</b> idzie do środka <b>def</b>, a <code>print(i)</code> do środka <b>for</b>.', '„Start!” stoi w <b>def</b>, ale pod pętlą (nie w niej). Wywołanie <code>odliczaj(3)</code> na samym dole.'],
      en: ['<b>for</b> goes inside <b>def</b>, and <code>print(i)</code> inside <b>for</b>.', '“Go!” stands in <b>def</b>, but below the loop (not in it). The call <code>countdown(3)</code> at the very bottom.'] },
    'w-kurtka': { pl: ['<b>if</b> idzie do środka <b>def</b>. Każdy <b>return</b> trafia do innej gałęzi.', '„weź kurtkę” do „tak”, „bez kurtki” do „inaczej”. Na dole najpierw print dla 5, potem dla 20.'],
      en: ['<b>if</b> goes inside <b>def</b>. Each <b>return</b> goes into a different branch.', '“take a jacket” into “yes”, “no jacket” into “else”. At the bottom: first the print for 5, then for 20.'] },
    'w-okrazenia': { pl: ['Funkcja na górze z <b>return</b> w środku, pod nią pętla.', '<b>print</b> idzie do środka <b>for</b> — wtedy wykona się dla 1, 3 i 5.'],
      en: ['The function at the top with <b>return</b> inside, the loop below it.', '<b>print</b> goes inside <b>for</b> — then it runs for 1, 3 and 5.'] },
    'w-kubek': { pl: ['<code>self.woda = woda</code> do „co obiekt pamięta”, <b>def wypij</b> do „co obiekt umie”.', '<code>self.woda -= ile</code> idzie do środka <b>wypij</b>. Pod klasą: utwórz kubek, wypij, wypisz.'],
      en: ['<code>self.water = water</code> into “what the object remembers”, <b>def drink</b> into “what the object can do”.', '<code>self.water -= amount</code> goes inside <b>drink</b>. Below the class: create the cup, drink, print.'] },
    'w-prostokat': { pl: ['Oba klocki <code>self.… = …</code> idą do „co obiekt pamięta”.', '<b>return</b> do środka <b>def pole</b>, a <b>def</b> do „co obiekt umie”. Pod klasą: utwórz obiekt, potem print.'],
      en: ['Both <code>self.… = …</code> blocks go into “what the object remembers”.', '<b>return</b> goes inside <b>def area</b>, and the <b>def</b> into “what the object can do”. Below the class: create the object, then print.'] },
    'w-plecak': { pl: ['Pusta lista <code>self.rzeczy = []</code> do „co obiekt pamięta”, <b>def spakuj</b> do „co obiekt umie”.', 'W środku <b>spakuj</b> stoi <code>self.rzeczy.append(rzecz)</code>. Pod klasą: plecak, „mapa”, „latarka”, potem dwa printy.'],
      en: ['The empty list <code>self.items = []</code> into “what the object remembers”, <b>def pack</b> into “what the object can do”.', 'Inside <b>pack</b> is <code>self.items.append(item)</code>. Below the class: the backpack, “map”, “torch”, then the two prints.'] },
  };
})();
