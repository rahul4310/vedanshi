"""The Hangman Game
Order: 16

Guess the hidden animal name one letter at a time before the hangman is fully drawn! You get 6 lives — use them wisely.
"""
#step4 for the hangman game

print('''
 _                                             
| |                                            
| |__   __ _ _ __   __ _ _ __ ___   __ _ _ __  
| '_ \ / _` | '_ \ / _` | '_ ` _ \ / _` | '_ \ 
| | | | (_| | | | | (_| | | | | | | (_| | | | |
|_| |_|\__,_|_| |_|\__, |_| |_| |_|\__,_|_| |_|
                    __/ |                      
                   |___/                       ''')


HANGMANPICS = ['''
  +---+
  |   |
      |
      |
      |
      |
=========''', '''
  +---+
  |   |
  O   |
      |
      |
      |
=========''', '''
  +---+
  |   |
  O   |
  |   |
      |
      |
=========''', '''
  +---+
  |   |
  O   |
 /|   |
      |
      |
=========''', '''
  +---+
  |   |
  O   |
 /|\  |
      |
      |
=========''', '''
  +---+
  |   |
  O   |
 /|\  |
 /    |
      |
=========''', '''
  +---+
  |   |
  O   |
 /|\  |
 / \  |
      |
=========''']


import random

word_list = ["'ant", "baboon", "badger", "bat",  "bear" "beaver", "camel", "cat", "clam", "cobra", "cougar", "coyote", "crow", "deer", "dog", "donkey", "duck", "eagle", "ferret", "fox", "frog", "goat", "goose", "hawk", "lion", "lizard", "llama", "mole", "monkey", "moose", "mouse", "mule", "newt", "otter", "owl", "panda", "parrot", "pigeon", "python", "rabbit", "ram", "rat", "raven", "rhino", "salmon", "seal", "shark", "sheep", "skunk", "sloth", "snake", "spider", "stork", "swan", "tiger", "toad", "trout", "turkey", "turtle", "weasel", "whale", "wolf", "wombat", "zebra"] 
 

chosen_word = random.choice(word_list)
chosen_list = list(chosen_word)
#print(f"Pssst, the solution is {chosen_word}")

display = []
for letter in chosen_word:
    display += "_"
print (display)

lives = 6
hang_lives = 0

while not display == chosen_list and not lives == 0:
    guess = input("Guess a lowercase letter: ")
    word_len = len(chosen_word)

    flag = 0 # this flag tells us if the guessed word is found in the chosen word or not. flag = 0 means not found, flag =1 means found
    for position in range(word_len):
        letter = chosen_word[position]
        
        if letter == guess:
            display[position] = letter
            flag = 1
        
    if flag == 0:
        lives -= 1
        hang_lives += 1
        print(HANGMANPICS[hang_lives])
            
    
    print(display)
    print(f"Lives = {lives}")
if display == chosen_list:
    print("You win!")
else:
    print (f"You loose!, The word was {chosen_word}" )
