First, install the node packages:

- npm i

Then, run the server:

- npm run dev

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

#The task!

https://developer.spotify.com/documentation/web-api
- you will have to log in or create a spotify account.

Using the link to the spotify documentation above.
- Modify the search page.tsx to return a list of results artists results from spotify
- When an item in that list is clicked, I want to be redirected to a new dynamic route 'artists/[id]... the [id] will be the spotify id of the artist.
- this new artist/[id] page will display the artist name, a link to their spotify page and a list of their top 5 tracks. 
- style the pages however you want, but no styling is unacceptable. Tailwind css is packaged into this project.

Bonus:
- show a music player that allows playing/previewing of the artist top track.

