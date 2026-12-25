import Link from 'next/link';
import { useRouter } from 'next/router';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useSession, signIn, signOut } from 'next-auth/react';
import React, { useState } from 'react';
import email from '../../counselormail';
import fixName from '../../fixname';
import Head from 'next/head';

function TitleLink({ href, spacing, children }) {
    const { pathname } = useRouter();
    const current = pathname === href;
    const style = current
        ? 'text-dark fw-bold text-decoration-underline'
        : 'text-light text-decoration-none';

    return (
        <Link href={href}>
            <a className={`pt-2 fs-6 ${spacing} ${style}`} aria-current={current ? 'page' : undefined}>
                {children}
            </a>
        </Link>
    );
}

export default function TitleBar() {
    const { data: session, status } = useSession();

    let finalName = " ";

    if (status === "authenticated") {
        finalName = fixName(session.user.name);
    }



    return (<div className="text_spacing">
        <Head>
            <title>Kounsel</title>
            <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        </Head>
        <Navbar expand="lg" style={{ background: '#3dccc7' }}>
            <Container fluid>
                <Link href="/"><a className="text-decoration-none text-light fs-3 fw-bold">Kounsel</a></Link>
                <Navbar.Toggle aria-controls="navbarScroll" />
                <Navbar.Collapse id="navbarScroll">
                    <Nav
                        className="me-4 my-2 my-lg-0"
                        style={{ maxHeight: '100px' }}
                        navbarScroll
                    >
                        {status === "authenticated" &&
                            <TitleLink href="/dashboard" spacing="mx-4">Dashboard</TitleLink>}
                        {status === "unauthenticated" &&
                            <TitleLink href="/" spacing="mx-4">Home</TitleLink>}
                        <TitleLink href="/about" spacing="mr-4">About</TitleLink>
                        <TitleLink href="/articles" spacing="mx-4">Articles</TitleLink>
                        {status === "authenticated" && session.user.email != email &&
                            <TitleLink href="/mybookings" spacing="mr-4">My Bookings</TitleLink>}
                        {status === "authenticated" && session.user.email == email &&
                            <TitleLink href="/bookings" spacing="mr-4">Bookings</TitleLink>}
                        {status === "authenticated" &&
                            <TitleLink href="/profile" spacing="mx-4">My Profile</TitleLink>}
                        {status === "authenticated" &&
                            <Link href="">
                                <button className='text-decoration-none text-light mr-4 fs-6' onClick={() => signOut({ callbackUrl: '/' })} >Logout - {finalName}</button>
                            </Link>}
                        {status === "unauthenticated" &&
                            <Link href="">
                                <button className='cta-button text-decoration-none text-dark mr-4 fs-6' onClick={() => signIn('google', { callbackUrl: '/dashboard' })}>Login</button>
                            </Link>}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    </div>
    )
}
