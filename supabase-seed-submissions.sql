-- Sample submissions for The Wall
-- Run in Supabase SQL Editor after the main schema

INSERT INTO submissions (author_name, title, content, type) VALUES

-- English poems
('Amara W.', 'Rooftop Thoughts', 
'I write from rooftops where the city hums below,
where matatus paint the streets in chaos and in flow.
Nairobi never sleeps, she just pretends to rest,
and I, her restless child, still searching for what''s best.

The skyline cuts the clouds like promises half-kept,
and somewhere in Eastlands, a mother hasn''t slept.
But still we rise with sun, with hustle in our bones—
this city built on dreams and corrugated homes.', 'poem'),

('Nia K.', 'Letter to My Younger Self',
'Dear younger me,

You will lose people you thought were permanent. You will sit in rooms where nobody looks like you and wonder if you belong. You will write things in notebooks that you''ll be too afraid to read aloud.

Do it anyway.

The trembling in your voice is not weakness. It is the sound of something honest trying to exist in a world that rewards performance. Your words don''t need to be perfect. They just need to be yours.

One day you''ll stand in a room full of strangers and read a poem that makes someone cry. And in that moment, you''ll understand — you were never writing for yourself alone.

With love and impatience,
Future You', 'letter'),

-- Swahili poem
('Baraka M.', 'Jua la Asubuhi',
'Jua la asubuhi linapanda polepole,
Mwanga wake unaenea kama upendo wa mama.
Mitaa ya Nairobi inaanza kupumua,
Watoto wanakimbia, wazee wanatabasamu.

Kila siku ni zawadi, kila pumzi ni baraka,
Tunaandika maisha yetu kwa wino wa moyo.
Maneno yetu ni mbegu, tuyapande kwa uangalifu—
Kesho yatakuwa miti, yenye kivuli cha amani.', 'poem'),

-- Sheng piece
('Dex O.', 'Mtaa Chronicles',
'Kwa mtaa hakuna rehearsal,
life ni live performance na hujui script.
Unaanza day na mia moja kwa mfuko
na faith mob kwa roho.

Mama anasema "soma vitabu"
lakini streets zina syllabus yake.
Unajifunza kusoma faces,
kuskia silence, ku-dodge maneno ya watu.

But still, kuna beauty hapa—
kwa mama mboga akikuletea extra pilipili,
kwa boda guy akikushow shortcut,
kwa saa hizo za jioni ukiwatch jua ikiset
from rooftop ya plot yenu.

Hii ni home. Messy, loud, na real.
Na sitabadilisha kwa kitu.', 'poem'),

-- English story
('Lena A.', 'The Bench at Uhuru Gardens',
'She always sat on the same bench. Third from the left, under the jacaranda that bloomed purple every October. She came with a notebook — the kind with the brown cover that you buy for twenty bob at the bookshop on Moi Avenue.

Nobody knew what she wrote. The guard assumed love letters. The joggers assumed a diary. The old man who fed pigeons at noon assumed she was a student.

She was none of these things.

She was rewriting the ending of a story her mother had started — one about a girl who leaves Kisumu with nothing but a name and a bus ticket, and arrives in Nairobi with everything still ahead of her.

The bench didn''t know it was a desk. The jacaranda didn''t know it was a roof. And the girl didn''t know she was becoming a writer.

But the notebook knew. It always knows.', 'story'),

-- Swahili letter
('Jabali N.', 'Barua kwa Nairobi',
'Nairobi yangu,

Umenifundisha mengi — kuvumilia, kupigana, na kutabasamu hata siku ngumu. Mitaa yako ni shule, watu wako ni walimu, na kelele zako ni muziki ambao siwezi kusahau.

Wakati mwingine nakuchukia. Msongamano wako, jua lako kali, na bei zako za ajabu. Lakini kila jioni, ninapoona jua likianguka nyuma ya KICC, nakumbuka kwa nini bado niko hapa.

Wewe si mji tu. Wewe ni ndoto inayopumua.

Wako daima,
Mtoto wa Eastlands', 'letter'),

-- Sheng poem
('Stacy M.', 'Vibe Check',
'Leo mood ni different,
sky iko na hue ya lavender
na playlist iko on shuffle between
Bensoul na Billie Eilish.

Najiuliza — ni nani alisema
lazima u-figure out life by 25?
Maze bado sijui what I want for lunch
leave alone purpose na destiny.

But you know what? Ni sawa.
Kuna beauty kwa kutojua,
kuna freedom kwa ku-wander,
na kuna strength kwa kusema
"sijui, but I''m still here."

Na hiyo, my friend, ni enough.', 'poem'),

-- English poem
('Obi T.', 'Open Mic Confessions',
'I came to the open mic with shaking hands
and a poem folded four times in my pocket.
The MC said "next" and my legs said "no"
but my heart said "this is why you came."

So I stood under that single spotlight,
unfolded the paper like a secret,
and gave a room full of strangers
the truest thing I own.

Nobody clapped at first.
They just... breathed.
And in that silence I heard it —
the sound of being understood.

That''s the thing about poetry:
it doesn''t ask for applause.
It asks for presence.
And tonight, we were all here.', 'poem'),

-- Sheng story
('Kevin W.', 'Sato ya Sketch Tour',
'So last Sato tulienda sketch tour Kenyatta Avenue na Qwani fam. Mimi siezi draw to save my life lakini nikajiambia "what''s the worst that can happen?"

Worst that happened? Guide alitushow history ya Kipande House na bro, I almost cried. Haikuwa just a building anymore — ilikuwa a whole story ya watu wetu.

Then tukastop Jeevanjee Gardens na everyone akaanza ku-sketch. Mimi nikadraw kitu fulani — looked like a potato with windows lakini I was proud. Msee next to me alikuwa na masterpiece, watercolors na everything. Nikamushow yangu, akasema "bro that''s raw, I love it."

Na hapo ndio nikaelewa — art si about perfection. Ni about showing up na kutry. Same as life, same as this community.

Next month niko hapo tena. Na this time nacome na better pencils.', 'story');
