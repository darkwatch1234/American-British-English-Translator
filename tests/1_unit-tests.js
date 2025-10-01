const chai = require("chai");
const assert = chai.assert;
const Translator = require("../components/translator.js");

const translator = new Translator();

suite("Unit Tests", () => {
  // American to British
  test("Translate Mangoes are my favorite fruit. to British English", () => {
    assert.include(
      translator.translate(
        "Mangoes are my favorite fruit.",
        "american-to-british",
      ).translation,
      '<span class="highlight">favourite</span>',
    );
  });

  test("Translate I ate yogurt for breakfast. to British English", () => {
    assert.include(
      translator.translate("I ate yogurt for breakfast.", "american-to-british")
        .translation,
      '<span class="highlight">yoghurt</span>',
    );
  });

  test("Translate We had a party at my friend's condo. to British English", () => {
    assert.include(
      translator.translate(
        "We had a party at my friend's condo.",
        "american-to-british",
      ).translation,
      '<span class="highlight">flat</span>',
    );
  });

  test("Translate Can you toss this in the trashcan for me? to British English", () => {
    assert.include(
      translator.translate(
        "Can you toss this in the trashcan for me?",
        "american-to-british",
      ).translation,
      '<span class="highlight">bin</span>',
    );
  });

  test("Translate The parking lot was full. to British English", () => {
    assert.include(
      translator.translate("The parking lot was full.", "american-to-british")
        .translation,
      '<span class="highlight">car park</span>',
    );
  });

  test("Translate Like a high tech Rube Goldberg machine. to British English", () => {
    assert.include(
      translator.translate(
        "Like a high tech Rube Goldberg machine.",
        "american-to-british",
      ).translation,
      '<span class="highlight">Heath Robinson device</span>',
    );
  });

  test("Translate To play hooky means to skip class or work. to British English", () => {
    assert.include(
      translator.translate(
        "To play hooky means to skip class or work.",
        "american-to-british",
      ).translation,
      '<span class="highlight">bunk off</span>',
    );
  });

  test("Translate No Mr. Bond, I expect you to die. to British English", () => {
    assert.include(
      translator.translate(
        "No Mr. Bond, I expect you to die.",
        "american-to-british",
      ).translation,
      '<span class="highlight">Mr</span>',
    );
  });

  test("Translate Dr. Grosh will see you now. to British English", () => {
    assert.include(
      translator.translate("Dr. Grosh will see you now.", "american-to-british")
        .translation,
      '<span class="highlight">Dr</span>',
    );
  });

  test("Translate Lunch is at 12:15 today. to British English", () => {
    assert.include(
      translator.translate("Lunch is at 12:15 today.", "american-to-british")
        .translation,
      '<span class="highlight">12.15</span>',
    );
  });

  // British to American
  test("Translate We watched the footie match for a while. to American English", () => {
    assert.include(
      translator.translate(
        "We watched the footie match for a while.",
        "british-to-american",
      ).translation,
      '<span class="highlight">soccer</span>',
    );
  });

  test("Translate Paracetamol takes up to an hour to work. to American English", () => {
    assert.include(
      translator.translate(
        "Paracetamol takes up to an hour to work.",
        "british-to-american",
      ).translation,
      '<span class="highlight">Tylenol</span>',
    );
  });

  test("Translate First, caramelise the onions. to American English", () => {
    assert.include(
      translator.translate(
        "First, caramelise the onions.",
        "british-to-american",
      ).translation,
      '<span class="highlight">caramelize</span>',
    );
  });

  test("Translate I spent the bank holiday at the funfair. to American English", () => {
    assert.include(
      translator.translate(
        "I spent the bank holiday at the funfair.",
        "british-to-american",
      ).translation,
      '<span class="highlight">public holiday</span>',
    );
  });

  test("Translate I had a bicky then went to the chippy. to American English", () => {
    assert.include(
      translator.translate(
        "I had a bicky then went to the chippy.",
        "british-to-american",
      ).translation,
      '<span class="highlight">cookie</span>',
    );
  });

  test("Translate I've just got bits and bobs in my bum bag. to American English", () => {
    assert.include(
      translator.translate(
        "I've just got bits and bobs in my bum bag.",
        "british-to-american",
      ).translation,
      '<span class="highlight">fanny pack</span>',
    );
  });

  test("Translate The car boot sale at Boxted Airfield was called off. to American English", () => {
    assert.include(
      translator.translate(
        "The car boot sale at Boxted Airfield was called off.",
        "british-to-american",
      ).translation,
      '<span class="highlight">swap meet</span>',
    );
  });

  test("Translate Have you met Mrs Kalyani? to American English", () => {
    assert.include(
      translator.translate("Have you met Mrs Kalyani?", "british-to-american")
        .translation,
      '<span class="highlight">Mrs.</span>',
    );
  });

  test("Translate Prof Joyner of King's College, London. to American English", () => {
    assert.include(
      translator.translate(
        "Prof Joyner of King's College, London.",
        "british-to-american",
      ).translation,
      '<span class="highlight">Prof.</span>',
    );
  });

  test("Translate Tea time is usually around 4 or 4.30. to American English", () => {
    assert.include(
      translator.translate(
        "Tea time is usually around 4 or 4.30.",
        "british-to-american",
      ).translation,
      '<span class="highlight">4:30</span>',
    );
  });

  // Highlighting tests
  test("Highlight translation in Mangoes are my favorite fruit.", () => {
    assert.include(
      translator.translate(
        "Mangoes are my favorite fruit.",
        "american-to-british",
      ).translation,
      '<span class="highlight">favourite</span>',
    );
  });

  test("Highlight translation in I ate yogurt for breakfast.", () => {
    assert.include(
      translator.translate("I ate yogurt for breakfast.", "american-to-british")
        .translation,
      '<span class="highlight">yoghurt</span>',
    );
  });

  test("Highlight translation in We watched the footie match for a while.", () => {
    assert.include(
      translator.translate(
        "We watched the footie match for a while.",
        "british-to-american",
      ).translation,
      '<span class="highlight">soccer</span>',
    );
  });

  test("Highlight translation in Paracetamol takes up to an hour to work.", () => {
    assert.include(
      translator.translate(
        "Paracetamol takes up to an hour to work.",
        "british-to-american",
      ).translation,
      '<span class="highlight">Tylenol</span>',
    );
  });
});