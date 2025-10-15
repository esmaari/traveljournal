import Header from "./components/Header"
import Entry from "./components/Entry"

import TravelData from "./data"

export default function App() {

  const travelEntry = TravelData.map((entry) => {

    return (
      <Entry
        key={entry.id}
        img={entry.img}
        src={entry.src}
        country={entry.country}
        googleMapsLink={entry.googleMapsLink}
        title={entry.title}
        dates={entry.dates}
        text={entry.text}
      />
    )
  })

  return (
    <>
     <Header />
      <main className="container">
        {travelEntry}

        <p className="credits">
          Images from <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer">Unsplash</a>
          </p>
      </main>
    </>
  )
}

