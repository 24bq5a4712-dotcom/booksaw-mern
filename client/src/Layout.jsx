// Header and footer copied from the BookSaw template; only link targets are wired up.
// memo keeps React from re-rendering markup that the template's jQuery plugins modify.
import { memo } from 'react';

export const Header = memo(function Header({ total }) {
  return (
    <div id="header-wrap">
		<div className="top-content">
			<div className="container-fluid">
				<div className="row">
					<div className="col-md-6">
						<div className="social-links">
							<ul>
								<li>
									<a href="#"><i className="icon icon-facebook"></i></a>
								</li>{' '}
								<li>
									<a href="#"><i className="icon icon-twitter"></i></a>
								</li>{' '}
								<li>
									<a href="#"><i className="icon icon-youtube-play"></i></a>
								</li>{' '}
								<li>
									<a href="#"><i className="icon icon-behance-square"></i></a>
								</li>
							</ul>
						</div>
					</div>
					<div className="col-md-6">
						<div className="right-element">
							<a href="/account" className="user-account for-buy"><i
									className="icon icon-user"></i><span>Account</span></a>{' '}
							<a href="/cart" className="cart for-buy"><i className="icon icon-clipboard"></i><span>Cart:({total} $)</span></a>{' '}
							<div className="action-menu">
								<div className="search-bar">
									<a href="#" className="search-button search-toggle" data-selector="#header-wrap">
										<i className="icon icon-search"></i>
									</a>
									<form role="search" method="get" action="/store" className="search-box">
										<input className="search-field text search-input" placeholder="Search"
											type="search" name="q" />
									</form>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
		<header id="header">
			<div className="container-fluid">
				<div className="row">
					<div className="col-md-2">
						<div className="main-logo">
							<a href="/"><img src="/images/main-logo.png" alt="logo" /></a>
						</div>
					</div>
					<div className="col-md-10">
						<nav id="navbar">
							<div className="main-menu stellarnav">
								<ul className="menu-list">
									<li className="menu-item active"><a href="#home">Home</a></li>{' '}
									<li className="menu-item has-sub">
										<a href="#pages" className="nav-link">Pages</a>{' '}
										<ul>
											<li className="active"><a href="/">Home</a></li>{' '}
											<li><a href="/">About</a></li>{' '}
											<li><a href="/">Styles</a></li>{' '}
											<li><a href="/">Blog</a></li>{' '}
											<li><a href="/">Post Single</a></li>{' '}
											<li><a href="/store">Our Store</a></li>{' '}
											<li><a href="/">Product Single</a></li>{' '}
											<li><a href="/">Contact</a></li>{' '}
											<li><a href="/">Thank You</a></li>
										</ul>
									</li>{' '}
									<li className="menu-item"><a href="#featured-books" className="nav-link">Featured</a></li>{' '}
									<li className="menu-item"><a href="#popular-books" className="nav-link">Popular</a></li>{' '}
									<li className="menu-item"><a href="#special-offer" className="nav-link">Offer</a></li>{' '}
									<li className="menu-item"><a href="#latest-blog" className="nav-link">Articles</a></li>{' '}
									<li className="menu-item"><a href="#download-app" className="nav-link">Download App</a></li>
								</ul>
								<div className="hamburger">
									<span className="bar"></span>{' '}
									<span className="bar"></span>{' '}
									<span className="bar"></span>
								</div>
							</div>
						</nav>
					</div>
				</div>
			</div>
		</header>
	</div>
  );
});

export const Footer = memo(function Footer() {
  return (
    <>
      <footer id="footer">
		<div className="container">
			<div className="row">
				<div className="col-md-4">
					<div className="footer-item">
						<div className="company-brand">
							<img src="/images/main-logo.png" alt="logo" className="footer-logo" />
							<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sagittis sed ptibus liberolectus
								nonet psryroin. Amet sed lorem posuere sit iaculis amet, ac urna. Adipiscing fames
								semper erat ac in suspendisse iaculis.</p>
						</div>
					</div>
				</div>
				<div className="col-md-2">
					<div className="footer-menu">
						<h5>About Us</h5>
						<ul className="menu-list">
							<li className="menu-item">
								<a href="#">vision</a>
							</li>{' '}
							<li className="menu-item">
								<a href="#">articles </a>
							</li>{' '}
							<li className="menu-item">
								<a href="#">careers</a>
							</li>{' '}
							<li className="menu-item">
								<a href="#">service terms</a>
							</li>{' '}
							<li className="menu-item">
								<a href="#">donate</a>
							</li>
						</ul>
					</div>
				</div>
				<div className="col-md-2">
					<div className="footer-menu">
						<h5>Discover</h5>
						<ul className="menu-list">
							<li className="menu-item">
								<a href="/">Home</a>
							</li>{' '}
							<li className="menu-item">
								<a href="/store">Books</a>
							</li>{' '}
							<li className="menu-item">
								<a href="#">Authors</a>
							</li>{' '}
							<li className="menu-item">
								<a href="#">Subjects</a>
							</li>{' '}
							<li className="menu-item">
								<a href="/store">Advanced Search</a>
							</li>
						</ul>
					</div>
				</div>
				<div className="col-md-2">
					<div className="footer-menu">
						<h5>My account</h5>
						<ul className="menu-list">
							<li className="menu-item">
								<a href="/account">Sign In</a>
							</li>{' '}
							<li className="menu-item">
								<a href="/cart">View Cart</a>
							</li>{' '}
							<li className="menu-item">
								<a href="/wishlist">My Wishtlist</a>
							</li>{' '}
							<li className="menu-item">
								<a href="/orders">Track My Order</a>
							</li>
						</ul>
					</div>
				</div>
				<div className="col-md-2">
					<div className="footer-menu">
						<h5>Help</h5>
						<ul className="menu-list">
							<li className="menu-item">
								<a href="#">Help center</a>
							</li>{' '}
							<li className="menu-item">
								<a href="#">Report a problem</a>
							</li>{' '}
							<li className="menu-item">
								<a href="#">Suggesting edits</a>
							</li>{' '}
							<li className="menu-item">
								<a href="#">Contact us</a>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</div>
	</footer>
	<div id="footer-bottom">
		<div className="container">
			<div className="row">
				<div className="col-md-12">
					<div className="copyright">
						<div className="row">
							<div className="col-md-6">
								<p>© 2022 All rights reserved. Free HTML Template by <a
										href="https://www.templatesjungle.com/" target="_blank">TemplatesJungle</a></p>
							</div>
							<div className="col-md-6">
								<div className="social-links align-right">
									<ul>
										<li>
											<a href="#"><i className="icon icon-facebook"></i></a>
										</li>{' '}
										<li>
											<a href="#"><i className="icon icon-twitter"></i></a>
										</li>{' '}
										<li>
											<a href="#"><i className="icon icon-youtube-play"></i></a>
										</li>{' '}
										<li>
											<a href="#"><i className="icon icon-behance-square"></i></a>
										</li>
									</ul>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
    </>
  );
});
