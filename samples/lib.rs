use std::collections::HashMap;

/// Counts words.
#[derive(Debug)]
pub struct Counter<'a> { words: HashMap<&'a str, u32> }

impl<'a> Counter<'a> {
    pub fn add(&mut self, word: &'a str) -> Option<u32> {
        let n = self.words.entry(word).or_insert(0);
        *n += 1;
        println!("{} seen {}", word, n);
        Some(*n)
    }
}
