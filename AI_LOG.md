# 21.12.26

Asked Gemini to summarize course assignment and format it to be read later on in a .md file for easier access to grading criteria, technical requirements etc. Both texts (from the website and the summarized version) has been proofread, to make sure there are no misunderstandings or anything left out.
I have not asked AI to generate any code, and it is aware of the AI Policy.
I have asked Gemini to help me with a plan on how to make better priorities based on earlier feedback on my failed JS2 assignment, close to a typical Kanban styled plan. In my previous assignment I had difficulties to land on a set structure for my folders. I've asked for a simple visual representation on how I can do so.
I have also questioned Gemini about Bootstrap, as to how I'm supposed to implement it to my code etc.

# 26.12.26

Asked VSC Copilot to point out mistakes done on my part in terms of styling, as there was content not showing. Turns out there were some logics that were colliding with each other, e.g. navigation bar was not showing and being pushed to the top due to the body { height: 100vh;}.

# 27.12.26

Asked VSC Copilot to review my loginUser function. Was pointed out that I was missing the method and body in the login request. AI also pointed out that I need to read the response as result.data.accessToken; because Noroff responses are wrapped in data.

# 30.12.26

Asked Gemini how to implement a replacement picture for when an image would not load. Learned of a small trick to place the the code above the rendering logic, as well as allowing it to not be overwritten by the default code. Having a replacement allowed the design to stay consistent.

Asked VSC Copilot if "link.href = `index.html?id=${product.id}`;" from my exam could be used in my code, as I had forgotten how to open a new link to the game. this was confirmed, but had to be edited (naturally). Learned about "link.target = "\_blank";" and "link.rel = "noopener";"

# 31.12.26

Asked Gemini to point out any logical crashes with the styling as it was distracting me. Asked also to explain how I am supposed to only allow @stud.noroff.no accounts, as well as only allow username to use a-z letters and \_ etc. as valid username input.

I've asked VSC Copilot if the sorting function on my previous assignments would be usable in this project, but it said it needed to modified to this repo in order to work.
I've also asked if it could explain if the fallback image could be used in the game.html file, and it recommended that I used a separate .js file for this purpose. Learned that I can set on const in a .js file, and import said const to other files for shared usage.

# 01.01.27

Asked VSC Copilot to review my code regarding login/register etc, after seeing multiple errors after inspection of the website. Saw that the listener.js already has a dupe which makes a lot of fuzz. I've been recommended to cut down on pages and I agree. I've started to lose track of where my code is for now. Further debugging was needed, and the lack of several if statements were required for the login to correctly redirect over to the index.html file.
