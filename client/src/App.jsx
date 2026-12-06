import { useEffect, useLayoutEffect } from 'react';
import { Header, Footer } from './Layout';
import Home from './pages/Home';
import Account, { home } from './pages/Account';
import { Store, BookDetail, Wishlist } from './pages/Store';
import { Cart, Orders } from './pages/Cart';
import { Seller, Admin } from './pages/Dashboards';
import { Page } from './components';
import { navigate, useRoute } from './router';
import { addToCart, setUser, signOut, useStore } from './store';
import { api, getToken } from './api';

// The behaviour of the template's js/script.js, applied once the header exists.
function useTemplate() {
  useLayoutEffect(() => {
    const $ = window.jQuery;
    const hamburger = document.querySelector('.hamburger');
    const menu = document.querySelector('.menu-list');
    const toggleMenu = () => { hamburger.classList.toggle('active'); menu.classList.toggle('responsive'); };
    const closeMenu = () => { hamburger.classList.remove('active'); menu.classList.remove('responsive'); };
    hamburger.addEventListener('click', toggleMenu);
    document.querySelectorAll('.nav-link').forEach((n) => n.addEventListener('click', closeMenu));

    const scrollNav = () => $('#header').toggleClass('fixed-top', $(window).scrollTop() >= 200);
    $(window).on('scroll.booksaw', scrollNav);
    scrollNav();

    $('#header-wrap').on('click.booksaw', '.search-toggle', function toggle(e) {
      $($(this).data('selector')).toggleClass('show').find('.search-input').focus();
      $(this).toggleClass('active');
      e.preventDefault();
    });
    $(document).on('click.booksaw touchstart.booksaw', (e) => {
      if (!$(e.target).is('.search-toggle, .search-toggle *, #header-wrap, #header-wrap *')) {
        $('.search-toggle').removeClass('active');
        $('#header-wrap').removeClass('show');
      }
    });

    // Header search box -> store search
    $('.search-box').on('submit.booksaw', function search(e) {
      e.preventDefault();
      navigate(`/store?q=${encodeURIComponent($(this).find('.search-input').val())}`);
      $('.search-toggle').removeClass('active');
      $('#header-wrap').removeClass('show');
    });

    // Every "Add to Cart" button, including slider clones.
    $(document).on('click.booksaw', '[data-book]', function add() {
      addToCart(JSON.parse(this.getAttribute('data-book')));
    });

    window.AOS.init({ duration: 1200, once: true });
    $('.stellarnav').stellarNav({ theme: 'plain', closingDelay: 250 });

    return () => {
      hamburger.removeEventListener('click', toggleMenu);
      $(window).off('.booksaw');
      $(document).off('.booksaw');
      $('#header-wrap, .search-box').off('.booksaw');
    };
  }, []);
}

// Pages that need a particular role. The server checks this again on every request.
function Guard({ role, children }) {
  const user = useStore((s) => s.user);
  const path = window.location.pathname;
  useEffect(() => {
    if (!user) navigate(`/account?next=${encodeURIComponent(path)}`);
    else if (user.role !== role) navigate(home[user.role]);
  }, [user, role, path]);
  return user?.role === role ? children : null;
}

function route({ path, search }) {
  const [, first = '', second = ''] = path.split('/');
  switch (first) {
    case '': return <Home />;
    case 'store': return <Store search={search} />;
    case 'book': return <BookDetail key={second} id={second} />;
    case 'cart': return <Cart />;
    case 'account': return <Account search={search} />;
    case 'orders': return <Guard role="user"><Orders /></Guard>;
    case 'wishlist': return <Guard role="user"><Wishlist /></Guard>;
    case 'seller': return <Guard role="seller"><Seller tab={second} /></Guard>;
    case 'admin': return <Guard role="admin"><Admin tab={second} /></Guard>;
    default: return <Page subtitle="404" title="Page not found"><p className="app-message"><a href="/">Back to home</a></p></Page>;
  }
}

export default function App() {
  const location = useRoute();
  const total = useStore((s) => s.cart.reduce((sum, l) => sum + l.price * l.qty, 0));
  const message = useStore((s) => s.message);
  useTemplate();

  // Refresh the account on load so blocked or deleted accounts are signed out.
  useEffect(() => {
    if (getToken()) api('/auth/me').then(setUser).catch((e) => { if (e.status === 401 || e.status === 403) signOut(); });
  }, []);

  return (
    <>
      <Header total={Number(total.toFixed(2))} />
      {route(location)}
      <Footer />
      {message && <div className="app-toast" role="status">{message}</div>}
    </>
  );
}
