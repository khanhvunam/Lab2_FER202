import Carousel from 'react-bootstrap/Carousel'

const promotions = [
  {
    id: 1,
    image:
      'banner1.jpg',
    title: 'DISCOVERY YOUT MOVIE',
    description: 'ENJOY THE LATEST MOVIE.',
  },
  {
    id: 2,
    image:
      'banner2.jpg',
    title: 'SPECIAL MOVIE TICKET',
    description: 'GET SPECIAL OFFERS WHEN BOOKING YOUR FAVORITE MOVIE TICKETS',
  },
  {
    id: 3,
    image:
      'banner3.jpg',
    title: 'BOOK YOUR TICKETS NOW',
    description: 'CHOOSE YOUR FAVORITE MOVIE.',
  },
]

function Banner() {
  return (
    <section className="promotion-banner" id="home">
      <Carousel controls indicators interval={3000} pause="hover" fade>
        {promotions.map((promotion) => (
          <Carousel.Item key={promotion.id}>
            <img
            style={{height: 500, width: 1500}}
              className="promotion-image"
              src={promotion.image}
              alt={promotion.title}
            />
            <Carousel.Caption className="promotion-caption">
              <h1>{promotion.title}</h1>
              <p>{promotion.description}</p>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>
    </section>
  )
}

export default Banner
