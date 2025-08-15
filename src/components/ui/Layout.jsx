import Head from 'next/head';

const Layout = ({ children }) => {
  return (
    <>
      <Head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content="Tejas Navale - Full Stack Developer Portfolio" />
        <link rel="icon" type="image/png" href="/favicon.png" />
      </Head>

      <main className="dark:bg-[#0a192f] dark:text-white transition-colors duration-300">
        {children}
      </main>
    </>
  );
};

export default Layout;