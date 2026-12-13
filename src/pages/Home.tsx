import source from "@/source.json";

function Home() {

  return (
    <div className="container py-4">
      <section className="row g-4">
      {
        source.Maps.map((eachMap, idx) => {
          return (
              <article className="col-12 col-sm-6 col-lg-4">
                <div className="card h-100 shadow-sm">

                <img src={eachMap.thumb} alt={`thumb_${eachMap.name}`} className="card-img-top" 
                style={{
                  width: '100%',
                  aspectRatio: (4 / 3),
                  objectFit: 'cover',
                }}/>

                <div className="card-body py-2">
                  <p className="card-text small fw-semibold mb-0">
                    {eachMap.name}
                  </p>
                </div>

                </div>
              </article>
          );
        })
      }
      </section>
    </div>
  )
}

export default Home;
