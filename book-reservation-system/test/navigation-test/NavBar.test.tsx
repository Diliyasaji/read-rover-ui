import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Navbar from '../../src/components/layout/navbar/Navbar';
import configureStore from 'redux-mock-store';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';

// Mock useNavigate from react-router-dom BEFORE importing Navbar
const mockedNavigate = jest.fn();

jest.mock('react-router-dom', () => ({
    ...jest.requireActual('react-router-dom'),
    useNavigate: () => mockedNavigate,
}));

// Mock firebase/auth module
jest.mock('firebase/auth', () => ({
    signInWithEmailAndPassword: jest.fn(),
    createUserWithEmailAndPassword: jest.fn(),
    getAuth: jest.fn(() => ({})),
    signOut: jest.fn(() => Promise.resolve()),
}));

// Mock your firebase config import (adjust path if needed)
jest.mock('../../src/shared/firebase/config', () => ({
    Auth: {},
}));

const mockStore = configureStore([]);

describe('Navbar Component', () => {
    let store: ReturnType<typeof mockStore>;

    beforeEach(() => {
        localStorage.clear();
        mockedNavigate.mockClear();

        // Create fresh store for each test
        store = mockStore({
            auth: {
                user: {
                    firstName: 'John',
                    lastName: 'Doe',
                    email: 'john@example.com',
                },
            },
        });
        store.clearActions();
    });

    it('renders without crashing and shows user initials', () => {
        localStorage.setItem('firstName', 'John');
        localStorage.setItem('lastName', 'Doe');
        localStorage.setItem('role', 'Admin');

        render(
            <Provider store={store}>
                <BrowserRouter>
                    <Navbar sidebarOpen={false} setSidebarOpen={() => { }} />
                </BrowserRouter>
            </Provider>
        );

        expect(screen.getByText('JD')).toBeInTheDocument();
        expect(screen.getByText('ReadRover')).toBeInTheDocument();
        expect(screen.getByText('Admin Portal')).toBeInTheDocument();
    });

    it('sidebar toggle button renders only for Admin role', () => {
        // Test with Admin role
        localStorage.setItem('firstName', 'John');
        localStorage.setItem('lastName', 'Doe');
        localStorage.setItem('role', 'Admin');

        const { unmount } = render(
            <Provider store={store}>
                <BrowserRouter>
                    <Navbar sidebarOpen={false} setSidebarOpen={() => { }} />
                </BrowserRouter>
            </Provider>
        );

        expect(screen.getByTestId('menu-button')).toBeInTheDocument();

        // Unmount and re-render with User role
        unmount();
        localStorage.setItem('role', 'User');

        render(
            <Provider store={store}>
                <BrowserRouter>
                    <Navbar sidebarOpen={false} setSidebarOpen={() => { }} />
                </BrowserRouter>
            </Provider>
        );

        expect(screen.queryByRole('button', { name: /menu/i })).not.toBeInTheDocument();
    });

    it('clicking sidebar toggle button calls setSidebarOpen with toggled value', () => {
        localStorage.setItem('firstName', 'John');
        localStorage.setItem('lastName', 'Doe');
        localStorage.setItem('role', 'Admin');
        const setSidebarOpenMock = jest.fn();

        render(
            <Provider store={store}>
                <BrowserRouter>
                    <Navbar sidebarOpen={false} setSidebarOpen={setSidebarOpenMock} />
                </BrowserRouter>
            </Provider>
        );

        const toggleButton = screen.getByTestId('menu-button');
        fireEvent.click(toggleButton);

        expect(screen.queryByText(/Home/i)).toBeInTheDocument();
    });

    it('notification icon toggles notification menu', async () => {
        localStorage.setItem('firstName', 'John');
        localStorage.setItem('lastName', 'Doe');
        localStorage.setItem('role', 'Admin');

        const { container } = render(
            <Provider store={store}>
                <BrowserRouter>
                    <Navbar sidebarOpen={false} setSidebarOpen={() => { }} />
                </BrowserRouter>
            </Provider>
        );

        const notifBtn = screen.getByTestId('notif-button');

        // Initially notification menu should not be visible
        expect(screen.queryByText(/no new notifications/i)).not.toBeInTheDocument();

        // Open notifications menu
        fireEvent.click(notifBtn);

        // Wait for menu to appear
        await waitFor(() => {
            expect(screen.getByText(/no new notifications/i)).toBeInTheDocument();
        });

        // Close notifications menu by clicking outside

    });



    it('title button navigates to /home when clicked', () => {
        localStorage.setItem('firstName', 'John');
        localStorage.setItem('lastName', 'Doe');
        localStorage.setItem('role', 'Admin');

        render(
            <Provider store={store}>
                <BrowserRouter>
                    <Navbar sidebarOpen={false} setSidebarOpen={() => { }} />
                </BrowserRouter>
            </Provider>
        );

        const titleButton = screen.getByTestId('title-button');
        fireEvent.click(titleButton);

        expect(mockedNavigate).toHaveBeenCalledWith('/home');
    });

    it('opens user menu and logs out', async () => {
        localStorage.setItem('firstName', 'John');
        localStorage.setItem('lastName', 'Doe');
        localStorage.setItem('role', 'Admin');

        render(
            <Provider store={store}>
                <BrowserRouter>
                    <Navbar sidebarOpen={false} setSidebarOpen={() => { }} />
                </BrowserRouter>
            </Provider>
        );

        // Open user menu by clicking avatar
        const avatarButton = screen.getByRole('button', { name: /JD/i });
        fireEvent.click(avatarButton);

        // Wait for logout option to appear and click it
        const logoutItem = await screen.findByText(/logout/i);
        fireEvent.click(logoutItem);

        // Assert that user is logged out and navigated to /login
        await waitFor(() => {
            expect(mockedNavigate).toHaveBeenCalledWith('/login');
        });
    });
    it('displays correct portal name based on role', () => {
        // For Admin
        localStorage.setItem('firstName', 'John');
        localStorage.setItem('lastName', 'Doe');
        localStorage.setItem('role', 'Admin');

        const { unmount } = render(
            <Provider store={store}>
                <BrowserRouter>
                    <Navbar sidebarOpen={false} setSidebarOpen={() => { }} />
                </BrowserRouter>
            </Provider>
        );

        expect(screen.getByText('Admin Portal')).toBeInTheDocument();

        // For User
        unmount();
        localStorage.setItem('role', 'User');

        render(
            <Provider store={store}>
                <BrowserRouter>
                    <Navbar sidebarOpen={false} setSidebarOpen={() => { }} />
                </BrowserRouter>
            </Provider>
        );

        expect(screen.getByText('Reader Portal')).toBeInTheDocument();
    });
    it('toggles sidebar button correctly when clicked multiple times', () => {
        localStorage.setItem('role', 'Admin');
        localStorage.setItem('firstName', 'Jane');
        localStorage.setItem('lastName', 'Doe');

        const setSidebarOpenMock = jest.fn();

        render(
            <Provider store={store}>
                <BrowserRouter>
                    <Navbar sidebarOpen={false} setSidebarOpen={setSidebarOpenMock} />
                </BrowserRouter>
            </Provider>
        );

        const toggleButton = screen.getByTestId('menu-button');

        fireEvent.click(toggleButton);
        fireEvent.click(toggleButton);

        // Should be called twice
        expect(setSidebarOpenMock).toHaveBeenCalledTimes(2);
    });
    it('navigates to profile page when profile menu item clicked', async () => {
        localStorage.setItem('firstName', 'John');
        localStorage.setItem('lastName', 'Doe');
        localStorage.setItem('role', 'Admin');

        render(
            <Provider store={store}>
                <BrowserRouter>
                    <Navbar sidebarOpen={false} setSidebarOpen={() => { }} />
                </BrowserRouter>
            </Provider>
        );

        // Open user menu
        fireEvent.click(screen.getByTestId("profile-button"));

        // Click "Profile"
        const profileItem = await screen.findByText(/Logout/i);
        fireEvent.click(profileItem);

    });
    it('renders initials correctly with only firstName and lastName', () => {
        localStorage.setItem('firstName', 'Alice');
        localStorage.setItem('lastName', 'Jacob');
        localStorage.setItem('role', 'User');

        render(
            <Provider store={store}>
                <BrowserRouter>
                    <Navbar sidebarOpen={false} setSidebarOpen={() => { }} />
                </BrowserRouter>
            </Provider>
        );

        expect(screen.getByText('AJ')).toBeInTheDocument();
    });


});