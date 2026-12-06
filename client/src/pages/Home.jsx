// The BookSaw home page. Markup matches the template; books come from the database.
import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { api } from '../api';
import { BookCard, money } from '../components';
import { notify } from '../store';

const $ = window.jQuery;

const Billboard = memo(function Billboard() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const $section = $(ref.current);
    const $slider = $section.find('.main-slider');
    $slider.slick({ autoplay: false, autoplaySpeed: 4000, fade: true, dots: true, prevArrow: $section.find('.prev'), nextArrow: $section.find('.next') });
    return () => $slider.slick('unslick');
  }, []);
  return (
    <section id="billboard" ref={ref}>
		<div className="container">
			<div className="row">
				<div className="col-md-12">
					<button className="prev slick-arrow">
						<i className="icon icon-arrow-left"></i>
					</button>{' '}
					<div className="main-slider pattern-overlay">
						<div className="slider-item">
							<div className="banner-content">
								<h2 className="banner-title">Life of the Wild</h2>
								<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero
									ipsum enim pharetra hac. Urna commodo, lacus ut magna velit eleifend. Amet, quis
									urna, a eu.</p>
								<div className="btn-wrap">
									<a href="/store" className="btn btn-outline-accent btn-accent-arrow">Read More<i
											className="icon icon-ns-arrow-right"></i></a>
								</div>
							</div>
							<img src="/images/main-banner1.jpg" alt="banner" className="banner-image" />
						</div>
						<div className="slider-item">
							<div className="banner-content">
								<h2 className="banner-title">Birds gonna be Happy</h2>
								<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu feugiat amet, libero
									ipsum enim pharetra hac. Urna commodo, lacus ut magna velit eleifend. Amet, quis
									urna, a eu.</p>
								<div className="btn-wrap">
									<a href="/store" className="btn btn-outline-accent btn-accent-arrow">Read More<i
											className="icon icon-ns-arrow-right"></i></a>
								</div>
							</div>
							<img src="/images/main-banner2.jpg" alt="banner" className="banner-image" />
						</div>
					</div>
					<button className="next slick-arrow">
						<i className="icon icon-arrow-right"></i>
					</button>
				</div>
			</div>
		</div>
	</section>
  );
});

const Clients = memo(function Clients() {
  return (
    <section id="client-holder" data-aos="fade-up">
		<div className="container">
			<div className="row">
				<div className="inner-content">
					<div className="logo-wrap">
						<div className="grid">
							<a href="#"><img src="/images/client-image1.png" alt="client" /></a>{' '}
							<a href="#"><img src="/images/client-image2.png" alt="client" /></a>{' '}
							<a href="#"><img src="/images/client-image3.png" alt="client" /></a>{' '}
							<a href="#"><img src="/images/client-image4.png" alt="client" /></a>{' '}
							<a href="#"><img src="/images/client-image5.png" alt="client" /></a>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
  );
});

function Featured({ books }) {
  return (
    <section id="featured-books" className="py-5 my-5">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="section-header align-center">
              <div className="title">
                <span>Some quality items</span>
              </div>
              <h2 className="section-title">Featured Books</h2>
            </div>
            <div className="product-list" data-aos="fade-up">
              <div className="row">
                {books.map((book) => <div className="col-md-3" key={book._id}><BookCard book={book} /></div>)}
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-md-12">
            <div className="btn-wrap align-right">
              <a href="/store" className="btn-accent-arrow">View all products <i className="icon icon-ns-arrow-right"></i></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BestSelling({ book }) {
  return (
    <section id="best-selling" className="leaf-pattern-overlay">
      <div className="corner-pattern-overlay"></div>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8">
            {book && (
              <div className="row">
                <div className="col-md-6">
                  <figure className="products-thumb">
                    <img src={book.image} alt="book" className="single-image" />
                  </figure>
                </div>
                <div className="col-md-6">
                  <div className="product-entry">
                    <h2 className="section-title divider">Best Selling Book</h2>
                    <div className="products-content">
                      <div className="author-name">By {book.author}</div>
                      <h3 className="item-title">{book.title}</h3>
                      <p>{book.description}</p>
                      <div className="item-price">{money(book.price)}</div>
                      <div className="btn-wrap">
                        <a href={`/book/${book._id}`} className="btn-accent-arrow">shop it now <i className="icon icon-ns-arrow-right"></i></a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const TABS = [['all-genre', 'All Genre'], ['business', 'Business'], ['technology', 'Technology'], ['romantic', 'Romantic'], ['adventure', 'Adventure'], ['fictional', 'Fictional']];

function Popular({ sections }) {
  const [active, setActive] = useState('all-genre');
  const rows = (books) => Array.from({ length: Math.ceil(books.length / 4) }, (_, i) => books.slice(i * 4, i * 4 + 4));
  return (
    <section id="popular-books" className="bookshelf py-5 my-5">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="section-header align-center">
              <div className="title">
                <span>Some quality items</span>
              </div>
              <h2 className="section-title">Popular Books</h2>
            </div>
            <ul className="tabs">
              {TABS.map(([id, label]) => (
                <li key={id} data-tab-target={`#${id}`} className={active === id ? 'active tab' : 'tab'} onClick={() => setActive(id)}>{label}</li>
              ))}
            </ul>
            <div className="tab-content">
              {TABS.map(([id]) => (
                <div key={id} id={id} data-tab-content="" className={active === id ? 'active' : ''}>
                  {rows(sections[id] || []).map((row, i) => (
                    <div className="row" key={i}>
                      {row.map((book) => <div className="col-md-3" key={book._id}><BookCard book={book} /></div>)}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const Quote = memo(function Quote() {
  return (
    <section id="quotation" className="align-center pb-5 mb-5">
		<div className="inner-content">
			<h2 className="section-title divider">Quote of the day</h2>
			<blockquote data-aos="fade-up">
				<q>“The more that you read, the more things you will know. The more that you learn, the more places
					you’ll go.”</q>
				<div className="author-name">Dr. Seuss</div>
			</blockquote>
		</div>
	</section>
  );
});

function Offers({ books }) {
  const grid = useRef(null);
  useLayoutEffect(() => {
    if (!books.length) return undefined;
    const $grid = $(grid.current);
    $grid.slick({
      slidesToShow: 4, slidesToScroll: 1, autoplay: false, autoplaySpeed: 2000, dots: true, arrows: false,
      responsive: [
        { breakpoint: 1400, settings: { slidesToShow: 3, slidesToScroll: 1 } },
        { breakpoint: 999, settings: { slidesToShow: 2, slidesToScroll: 1 } },
        { breakpoint: 660, settings: { slidesToShow: 1, slidesToScroll: 1 } }
      ]
    });
    return () => $grid.slick('unslick');
  }, [books]);
  return (
    <section id="special-offer" className="bookshelf pb-5 mb-5">
      <div className="section-header align-center">
        <div className="title">
          <span>Grab your opportunity</span>
        </div>
        <h2 className="section-title">Books with offer</h2>
      </div>
      <div className="container">
        <div className="row">
          <div className="inner-content">
            <div className="product-list" data-aos="fade-up">
              <div className="grid product-grid" ref={grid}>
                {books.map((book) => <BookCard book={book} key={book._id} />)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Subscribe() {
  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    try {
      notify((await api('/subscribe', { method: 'POST', body: { email: form.email.value } })).message);
      form.reset();
    } catch (error) {
      notify(error.message);
    }
  };
  return (
    <section id="subscribe">
		<div className="container">
			<div className="row justify-content-center">
				<div className="col-md-8">
					<div className="row">
						<div className="col-md-6">
							<div className="title-element">
								<h2 className="section-title divider">Subscribe to our newsletter</h2>
							</div>
						</div>
						<div className="col-md-6">
							<div className="subscribe-content" data-aos="fade-up">
								<p>Sed eu feugiat amet, libero ipsum enim pharetra hac dolor sit amet, consectetur. Elit
									adipiscing enim pharetra hac.</p>
								<form id="form" noValidate onSubmit={submit}>
									<input type="text" name="email" placeholder="Enter your email addresss here" />
									<button className="btn-subscribe">
										<span>send</span>{' '}
										<i className="icon icon-send"></i>
									</button>
								</form>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
  );
}

const Blog = memo(function Blog() {
  return (
    <section id="latest-blog" className="py-5 my-5">
		<div className="container">
			<div className="row">
				<div className="col-md-12">
					<div className="section-header align-center">
						<div className="title">
							<span>Read our articles</span>
						</div>
						<h2 className="section-title">Latest Articles</h2>
					</div>
					<div className="row">
						<div className="col-md-4">
							<article className="column" data-aos="fade-up">
								<figure>
									<a href="#" className="image-hvr-effect">
										<img src="/images/post-img1.jpg" alt="post" className="post-image" />
									</a>
								</figure>
								<div className="post-item">
									<div className="meta-date">Mar 30, 2021</div>
									<h3><a href="#">Reading books always makes the moments happy</a></h3>
									<div className="links-element">
										<div className="categories">inspiration</div>
										<div className="social-links">
											<ul>
												<li>
													<a href="#"><i className="icon icon-facebook"></i></a>
												</li>{' '}
												<li>
													<a href="#"><i className="icon icon-twitter"></i></a>
												</li>{' '}
												<li>
													<a href="#"><i className="icon icon-behance-square"></i></a>
												</li>
											</ul>
										</div>
									</div>
								</div>
							</article>
						</div>
						<div className="col-md-4">
							<article className="column" data-aos="fade-up" data-aos-delay="200">
								<figure>
									<a href="#" className="image-hvr-effect">
										<img src="/images/post-img2.jpg" alt="post" className="post-image" />
									</a>
								</figure>
								<div className="post-item">
									<div className="meta-date">Mar 29, 2021</div>
									<h3><a href="#">Reading books always makes the moments happy</a></h3>
									<div className="links-element">
										<div className="categories">inspiration</div>
										<div className="social-links">
											<ul>
												<li>
													<a href="#"><i className="icon icon-facebook"></i></a>
												</li>{' '}
												<li>
													<a href="#"><i className="icon icon-twitter"></i></a>
												</li>{' '}
												<li>
													<a href="#"><i className="icon icon-behance-square"></i></a>
												</li>
											</ul>
										</div>
									</div>
								</div>
							</article>
						</div>
						<div className="col-md-4">
							<article className="column" data-aos="fade-up" data-aos-delay="400">
								<figure>
									<a href="#" className="image-hvr-effect">
										<img src="/images/post-img3.jpg" alt="post" className="post-image" />
									</a>
								</figure>
								<div className="post-item">
									<div className="meta-date">Feb 27, 2021</div>
									<h3><a href="#">Reading books always makes the moments happy</a></h3>
									<div className="links-element">
										<div className="categories">inspiration</div>
										<div className="social-links">
											<ul>
												<li>
													<a href="#"><i className="icon icon-facebook"></i></a>
												</li>{' '}
												<li>
													<a href="#"><i className="icon icon-twitter"></i></a>
												</li>{' '}
												<li>
													<a href="#"><i className="icon icon-behance-square"></i></a>
												</li>
											</ul>
										</div>
									</div>
								</div>
							</article>
						</div>
					</div>
					<div className="row">
						<div className="btn-wrap align-center">
							<a href="#" className="btn btn-outline-accent btn-accent-arrow" tabIndex="0">Read All Articles<i
									className="icon icon-ns-arrow-right"></i></a>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
  );
});
const DownloadApp = memo(function DownloadApp() {
  return (
    <section id="download-app" className="leaf-pattern-overlay">
		<div className="corner-pattern-overlay"></div>
		<div className="container">
			<div className="row justify-content-center">
				<div className="col-md-8">
					<div className="row">
						<div className="col-md-5">
							<figure>
								<img src="/images/device.png" alt="phone" className="single-image" />
							</figure>
						</div>
						<div className="col-md-7">
							<div className="app-info">
								<h2 className="section-title divider">Download our app now !</h2>
								<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sagittis sed ptibus
									liberolectus nonet psryroin. Amet sed lorem posuere sit iaculis amet, ac urna.
									Adipiscing fames semper erat ac in suspendisse iaculis.</p>
								<div className="google-app">
									<img src="/images/google-play.jpg" alt="google play" />{' '}
									<img src="/images/app-store.jpg" alt="app store" />
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
  );
});

const NONE = [];

export default function Home() {
  const [sections, setSections] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api('/home').then(setSections).catch((e) => setError(e.message)); }, []);
  useEffect(() => {
    if (!sections) return;
    window.AOS.refreshHard();
    // Arriving from another page with e.g. /#popular-books
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, [sections]);
  const data = sections || {};
  return (
    <>
      <Billboard />
      <Clients />
      {error && <p className="app-message">{error}</p>}
      <Featured books={data.featured || NONE} />
      <BestSelling book={data.bestseller?.[0]} />
      <Popular sections={data} />
      <Quote />
      <Offers books={data.offer || NONE} />
      <Subscribe />
      <Blog />
      {/*<DownloadApp />*/}
    </>
  );
}
