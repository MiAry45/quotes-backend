const express = require("express")
const cors = require("cors")
const app = express();
const PORT = process.env.PORT || 5000;  
app.use(cors())
app.use(express.json());
const data = {
 happy: {
    quotes: [
      "Happiness is a choice.",
      "Smile, and the world smiles with you.",
      "Joy springs eternal in a heart that sings.",
      "Gratitude is the gateway to joy.",
      "A cheerful heart heals many wounds.",
      "Bliss is found in simplicity.",
      "Contentment is the greatest wealth.",
      "True joy multiplies when shared.",
      "Laughter is the music of the soul.",
      "The light of happiness glows from within.",
      "Peace begins with a smile.",
      "To dance through life is to live twice."
    ],
    stories: [
      "In the forest of Kamyaka, Yudhishthira once found himself weary from exile. Yet, every morning, he chose to rise before sunrise, offer his prayers, and greet the trees as if they were friends. Draupadi once asked him how he managed to stay so calm. He replied, 'Sorrow is real, but so is joy. And joy is mine to choose.'",
      "In the Sabha Parva, when Krishna entered the court of the Kauravas, he smiled with a radiance that silenced envy. Duryodhana scowled, but the elders smiled back, warmth blossoming in their hearts. Krishna’s smile reminded all that light, even in hostile spaces, invites light.",
      "As Krishna played his flute by the Yamuna, animals gathered, birds stopped mid-flight, and Gopis danced barefoot with laughter. That joy—pure and childlike—flowed from the music of devotion, a reminder that happiness is born from within, not won from the world.",
      "When Sudama, a poor Brahmin, visited Krishna in Dwarka, he hesitated, ashamed of his humble offering of flattened rice. Krishna welcomed him with tears and gratitude. That day, Sudama learned that gratitude—offered and received—can fill the soul more than gold.",
      "During the Vanavasa, Bhima found a wildflower and offered it to Draupadi with a grin, saying it was 'a warrior’s bouquet.' She laughed for the first time in days. Joy, he realized, was not always in conquest—it could live in small acts of affection.",
      "In the Shiva Purana, Parvati once asked Lord Shiva what makes him smile when the universe trembles. He answered, 'The giggle of a child, the scent of a blooming lotus, and a devotee’s first prayer at dawn. Simple things. Eternal joy.'",
      "King Harishchandra, stripped of throne and family, still smiled as he worked at the cremation ground. When asked why, he said, 'Truth is my anchor. Contentment is not born of possession, but of purpose. That brings me peace.'",
      "When Arjuna shared his bow with a young boy who wanted to imitate him, he chuckled and guided the child. Krishna, watching, whispered, 'The warrior who shares his power multiplies his joy.'",
      "A tale from the Bhagavata Purana tells of a monkey who danced to Krishna’s flute and made the entire village laugh. For weeks after, people retold the scene, their troubles momentarily forgotten. Laughter, they learned, is divine medicine.",
      "In the Upanishads, it is said that the atman (soul) glows with a light of bliss. A sage once meditated until that inner light made his face glow. When asked what he saw, he said, 'Only joy. It lives in every breath if one learns to look.'",
      "Saint Mirabai, singing to Lord Krishna in the streets despite exile and ridicule, glowed with a joy unshaken. 'My heart is full of Krishna,' she would say. 'What room is left for sorrow?'",
      "A young boy once danced before a Shiva lingam with no ritual, no prayer—just pure abandon. The priest scolded him, but the Shiva lingam glowed. The gods, it is said, smile upon those who dance with life, not fear it."
    ]
  },
  sad: {
    quotes: [
      "Tears come from the heart, not the brain.",
      "Sadness flies away on the wings of time.",
      "Grief is the price we pay for love.",
      "Even the moon has dark nights.",
      "Some lessons are taught by pain alone.",
      "The soul remembers what the mind forgets.",
      "A broken heart still beats.",
      "Sorrow deepens the well of wisdom.",
      "Loss is a teacher none seek, but all know.",
      "The silent cry is the loudest of all.",
      "We weep not only for others, but for ourselves left behind.",
      "Not all battles are fought with swords—some with tears."
    ],
    stories: [
      "In the Mahābhārata, when Karna learned that Kunti was his mother, a storm raged in his soul. He did not cry in her presence, but later, under the silent moon, tears fell freely. He wept not only for himself, but for the brothers he had fought all his life without knowing they were his own.",
      "When Ganga left King Shantanu after releasing their last son, he stood by the riverbank, helpless and hollow. The mighty king, who ruled kingdoms, could not command a heart to stay. Time healed his rule, but never fully filled the empty space in his soul.",
      "Arjuna wept silently after Abhimanyu's death—not in the field, but in his tent, when no one was watching. The grief of a warrior is not in his screams but in the silence he endures. He had taught his son to fight, but could not teach him to return.",
      "Draupadi, dragged into the court and humiliated, cried not just from outrage, but from betrayal. Her five husbands sat in silence, and each tear she shed that day turned into fire—fueling the war that would burn the Kauravas to ashes.",
      "Bhishma, lying on his bed of arrows, watched birds fly freely above while he could not move. Yet his eyes held no bitterness—only a solemn understanding. Sorrow had taught him patience, and pain had made him wise.",
      "In the Ramayana, when Sita sat in Ashoka Vatika under Ravana’s captivity, she wept under the trees, whispering Rama’s name. Each falling leaf seemed to carry her pain to the winds. Her sorrow became her strength, her tears an offering of loyalty.",
      "A tale in the Śivapurāṇa speaks of a devotee who lost her child during a pilgrimage. She placed the body before a Shiva lingam and cried without words. Shiva appeared not with thunder, but as a breeze that soothed her soul. Her pain was not erased—but sanctified.",
      "When Uttara heard that her husband Abhimanyu was slain in battle, her cries shook the palace. She was with child, her future unborn. Yet she walked into Krishna’s presence and asked only for her son to live. Her sorrow moved even the divine to grant protection.",
      "Vidura once stood weeping by the palace gates. Though wise and just, his voice was never strong enough to stop Duryodhana’s cruelty. His sadness was not weakness—it was the ache of a man who saw the storm coming but could not stop it.",
      "After the war, Gandhari removed her blindfold for the first time—not to see, but to cry. The battlefield was silent, the sons she had raised all gone. Her grief had no blame, no anger—only the sorrow of a mother who had lost everything to fate.",
      "A story tells of a child in a village temple who prayed daily to Shiva. One day, his dog died. He placed the dog’s collar on the Shiva idol and said, 'He loved me like you do.' The tears of the child were pure—and in the stillness, even the stone seemed to weep.",
      "Krishna once consoled a weeping widow whose son had died in battle. She asked, 'Why did you let him go?' He replied, 'Because even gods cannot shield a soul from its path. But know this—grief is not your punishment. It is proof that love was real.'"
    ]
  },
    anger: {
    quotes: [
      "Holding onto anger is like drinking poison.",
      "Anger dwells only in the bosom of fools.",
      "Rage blinds the eye of wisdom.",
      "The fire of fury burns its own house first.",
      "What is done in anger is often undone in regret.",
      "Even a wise man becomes a fool in wrath.",
      "He who conquers his anger is mightier than a warrior.",
      "Speak not in fury, lest words become arrows.",
      "Restraint is the true roar of a lion.",
      "Wrath is the shadow of wounded pride.",
      "To forgive is to master the self.",
      "Revenge is a chain, not a sword.",
      "In silence, the storm is tamed."
    ],
    stories: [
      "When Ashwatthama learned of his father Dronacharya’s death, he was consumed by rage. That night, he crept into the sleeping camp of the Pandavas and slew the sons of Draupadi. His anger led to irreversible bloodshed, and though he thought he had avenged his father, he only ensured his own curse for eternity.",
      "In the Mahābhārata, Draupadi, standing humiliated in the Kaurava court, swore that her hair would remain unbound until Dushasana’s blood washed it. Her anger was righteous—but it lit the fuse of the Kurukshetra war, reminding all that fury, even when just, consumes all sides.",
      "Parashurama, upon hearing of his father's murder by Kshatriyas, took up his axe and vowed to eliminate them from the earth. He wiped out entire dynasties in his wrath. But later, in solitude, he wept. His anger had won justice—but cost him peace.",
      "When Shiva opened his third eye in fury at Kama’s attempt to break his meditation, Kama was reduced to ashes. Though the gods rejoiced, Rati, Kama’s wife, mourned. Even divine wrath, when unrestrained, leaves collateral sorrow.",
      "Bhima once saw Duryodhana mock a starving woman in exile. His rage was like thunder, but Yudhishthira held his hand. 'Revenge in haste is a sword with no handle,' he said. Bhima's anger became fuel for justice—not chaos.",
      "In a tale from the Śivapurāṇa, a sage cursed a king who trampled sacred land. Later, learning the king meant no harm, the sage wept in regret. His anger, though justified, had turned his words into weapons he could not recall.",
      "During exile, Arjuna once faced a hunter who insulted him unknowingly. Arjuna drew his bow—but Krishna stopped him. 'A true warrior does not fire at barking dogs,' he said. Arjuna bowed, anger cooling into humility.",
      "Karna, mocked for his low birth, carried a silent fury all his life. It made him strong, yet bitter. At his death, he looked to the sky and whispered, 'If only my anger had been my teacher, not my master.'",
      "In a forgotten Purana tale, a prince once slapped a servant in anger. That night, he dreamed of a thousand slaps upon his own face. He awoke, weeping, and spent the rest of his life in service to the poor—redeeming a moment of rage with a lifetime of peace.",
      "Sati, unable to bear her father Daksha’s insult toward Shiva, immolated herself in protest. Her sacrifice shook the heavens, and Shiva’s anger destroyed Daksha’s yagna. The fire of grief-driven fury ended kingdoms—but also led to Sati’s rebirth as Parvati, a cycle of destruction and healing.",
      "In the Mahābhārata, Krishna once allowed Shishupala to insult him a hundred times. On the 101st, he struck him down with his discus. 'Patience is strength,' he told the kings, 'but tolerance does not mean weakness.'",
      "A rishi once held back his anger when a king ignored his advice. Years later, the king returned, wiser, and fell at the sage’s feet. 'Your silence taught me more than thunder ever could,' the king said.",
      "When Hanuman set Lanka ablaze after his tail was torched, his fury was righteous. But later, he prayed to Rama for forgiveness. 'Let my anger never burn beyond its purpose,' he said. That humility made him more than a warrior—it made him divine."
    ]
  },
    hopeless: {
    quotes: [
      "Even the darkest night will end and the sun will rise.",
      "Hope is being able to see that there is light despite all the darkness.",
      "When all seems lost, the soul finds its true strength.",
      "Faith is the torch in a cave of doubt.",
      "Not all who fall are lost—some are just learning to rise.",
      "In ruins lie the seeds of rebirth.",
      "Despair is a lie the heart tells when it forgets its purpose.",
      "The gods hear even the silent prayers.",
      "Rock bottom is the foundation of new beginnings.",
      "The path reveals itself to those who keep walking.",
      "One breath of faith can revive a drowning soul.",
      "Clouds may cover the sun, but cannot erase it.",
      "To fall is human, to rise again—divine."
    ],
    stories: [
      "After losing everything in the dice game, the Pandavas wandered the forests with nothing but exile and shame. One night, Draupadi wept beside a tree, asking the sky why dharma had failed them. Yudhishthira gently said, 'The stars are still above us. Where there are stars, there is still light. And where there is light, we walk.'",
      "When Arjuna saw the vast Kaurava army on the battlefield of Kurukshetra, he dropped his bow and trembled. His heart was filled with despair. But Krishna whispered truths into his soul—what he must do, and why he must fight. The Gita was born from that hopeless moment.",
      "In the Śivapurāṇa, a hunter once wandered into the forest during a storm, hungry and afraid. He climbed a tree to escape the wild beasts, unknowingly dropping leaves onto a Shiva lingam below. That night, as he shivered, Shiva appeared to bless him. Even fear-born actions can carry grace.",
      "Kunti, watching her sons suffer in the wilderness, once cried alone. 'Why must they bear this?' she asked. Krishna appeared and smiled, 'Because they are chosen to rise, not to stay fallen. Even lotus roots grow in mud.'",
      "A widowed woman in a village prayed daily at a ruined temple, though no idol remained. Her neighbors mocked her. Years later, a forgotten deity statue was found buried beneath her prayer spot. Her hope had kept the divine alive, even when no one else believed.",
      "Ghatotkacha, wounded and surrounded, bled onto the earth in his final battle. As the sky darkened, he laughed and said, 'Tell my father I fought like a mountain. My fall may be loud, but I rise in legend.'",
      "In a tale from the Bhāgavata Purāṇa, a frog trapped in a dry well croaked a prayer to Vishnu. For days, nothing came. One night, rain fell. The next morning, the well overflowed. The frog leapt out, singing praises. His tiny voice had not gone unheard.",
      "After the war, the fields of Kurukshetra were soaked with sorrow. Yudhishthira refused to be crowned. 'What king rules over ashes?' he asked. But the sages said, 'Rule with peace, for from peace, green grows again.'",
      "A devotee fell ill and was abandoned by his family. On his deathbed, he whispered, 'I have no one left but you, O Lord.' As his eyes closed, a divine light surrounded his body. What the world called hopeless, the heavens called ready.",
      "When Rama wept for Sita, stolen by Ravana, even the oceans sympathized. The Lord of Ayodhya—brave and noble—sank to his knees. But from that despair rose a bridge across the sea, and with it, hope for all who grieve.",
      "During the churning of the ocean, poison emerged first—dark, deadly, hopeless. The gods stepped back, afraid. But Shiva stepped forward and drank it all, turning his throat blue. Sometimes, what seems like the end is just the cost of protecting beginnings.",
      "An aged sculptor once worked on a statue of Vishnu for fifty years, but failed each time. On his deathbed, he carved a small idol from leftover stone and wept, saying, 'Forgive my failure.' That night, Vishnu appeared and said, 'This is the one I waited for.'",
      "When the city of Dwarka began to sink, its people cried out. Krishna stood calm. 'All that rises must set. But from the ocean’s depths, a new story will rise. Trust that this ending is not the final page.'"
    ]
  }

}
app.get("/quote/:mood",(req,res)=>{
    const mood = req.params.mood
    if(data[mood]){
        res.json(data[mood].quotes)
    }
    else{
        res.status(404).json({error:"Mood not Found"})
    }
});
app.get("/stories/:mood",(req,res)=>{
    const mood = req.params.mood;
    if(data[mood]){
        res.json(data[mood].stories)
    }
    else{
        res.status(404).json({error:"Mood not found"})
    }
})
app.get("/api/health",(req,res)=>{
  res.json({ok:true});
})
app.get("/random/:mood",(req,res)=>{
    const mood = req.params.mood
    if(data[mood]){
        const quotes = data[mood].quotes;
        const stories = data[mood].stories;
        let c = Math.floor(Math.random()*quotes.length)
        const randomQuote = quotes[c]
        const randomStory = stories[c]
        res.json({quote:randomQuote,story:randomStory})
    }
})
app.post("/add/:mood/quote",(req,res)=>{
    const mood = req.params.mood
    const {text} = req.body
    if(data[mood]){
        data[mood].quotes.push(text)
        res.json({success:true,quotes:data[mood].quotes})
    }
    else{
        res.status(404).json({error:"Mood not found!"})
    }
})
app.listen(PORT,()=>{
    console.log(`Server running at http://localhost:${PORT}`);
})
