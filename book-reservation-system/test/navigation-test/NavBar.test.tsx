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






    describe('Navbar Component', () => {
        let store: ReturnType<typeof mockStore>;

        beforeEach(() => {
            mockedNavigate.mockClear();

            // Setup initial user state for tests - no localStorage now
            store = mockStore({
                auth: {
                    user: {
                        firstName: 'John',
                        lastName: 'Doe',
                        email: 'john@example.com',
                        role: 'Admin',
                        token: 'fake-token',
                    },
                },
            });

            store.clearActions();
        });

        it('renders without crashing and shows user initials', () => {
            render(
                <Provider store={store}>
                    <BrowserRouter>
                        <Navbar sidebarOpen={false} setSidebarOpen={() => { }} />
                    </BrowserRouter>
                </Provider>
            );

            expect(screen.getByText('JD')).toBeInTheDocument();

        });

        it('sidebar toggle button renders only for Admin role', () => {
            // Admin role from Redux state (already set in beforeEach)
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

            // Change store to User role
            store = mockStore({
                auth: {
                    user: {
                        firstName: 'John',
                        lastName: 'Doe',
                        email: 'john@example.com',
                        role: 'User',
                        token: 'fake-token',
                    },
                },
            });

            render(
                <Provider store={store}>
                    <BrowserRouter>
                        <Navbar sidebarOpen={false} setSidebarOpen={() => { }} />
                    </BrowserRouter>
                </Provider>
            );

            expect(screen.queryByRole('button', { name: /menu/i })).not.toBeInTheDocument();
        });

        // Repeat for other tests similarly: pass user info through store state

        // For example, testing title navigation:

        it('title button navigates to /home when clicked', () => {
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

        // And so on for the rest of your tests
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




});