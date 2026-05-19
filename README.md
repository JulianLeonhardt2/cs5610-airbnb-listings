# AirBNB Listing Reloaded

The second website I have ever built which is for a self-assessment that focuses on JavaScript and DOM. This website lists the first 50 San Francisco Airbnb listings from a local JSON file, with a sorting element that will allow the user to sort listings by distance to popular SF tourist attractions. This assignment is for the CS5610 - Web development summer course at Northeastern University. 

## Assignment Goal featrues
Each listing card dispalys the following: 
- **The Thumbnail photo** of the property
- **Listing name** and **full description of the property**
- **The price per night**
- **Top amenities** (Which I decided to show with pill tags)
- **Host name** and **host photo**
- A **Superhost badge** when applicable

### Creative addition: Filter by tourist attraction

For my creative addition I decided to go with a filter but one that is in refrence to the distance of SF landmarks. As being from the bay area myself I love coming into SF and exploring so I thought this would be the coolest idea. An idea that expands upon this is, having the filter connect to a persons google maps and then filtering based on the bookmarks that the user has in their given google maps account. That is a little above my pay grade at this point in the class.

However, for the filter: 
- Every listing card displays its distance from that attraction (in miles)
- The list re-sorts so the closest listing appear first
- Selecting "Show all listings" returns to the default order

The distance are computed as a straight line and not walking distance, I used **Haversine formula** on the latitude/longitiude embedded in each listing

## Project structure

airbnb_listing2/
-- index.html                        #Page markup andfilter bar
-- css/main.css                      #Card and filter-bar styles
-- js/main.js                        #Fetch, render, filter, distance, logic
-- airbnb_sf_listing_500.json        #Source data (500 SF listings)
