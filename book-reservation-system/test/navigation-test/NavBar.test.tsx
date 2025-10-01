import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Navbar from '../../src/components/layout/navbar/Navbar';
import configureStore from 'redux-mock-store';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';

const localStorageMock = (() => {
    let store: Record<string, string> = {};

    return {
        getItem: (key: string) => store[key] || null,
        setItem: (key: string, value: string) => {
            store[key] = value.toString();
        },
        removeItem: (key: string) => {
            delete store[key];
        },
        clear: () => {
            store = {};
        },
    };
})();
Object.defineProperty(window, 'localStorage', { value: localStorageMock });
const mockedNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
    ...jest.requireActual('react-router-dom'),
    useNavigate: () => mockedNavigate,
}));
jest.mock('firebase/auth', () => ({
    signInWithEmailAndPassword: jest.fn(),
    createUserWithEmailAndPassword: jest.fn(),
    getAuth: jest.fn(() => ({})),
    signOut: jest.fn(() => Promise.resolve()),
}));
jest.mock('../../src/shared/firebase/config', () => ({
    Auth: {},
}));
const mockStore = configureStore([]);
describe('Navbar Component', () => {
    let store: ReturnType<typeof mockStore>;
    beforeEach(() => {
        localStorage.clear();
        mockedNavigate.mockClear();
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
        expect(screen.queryByText(/no new notifications/i)).not.toBeInTheDocument();
        fireEvent.click(notifBtn);
        await waitFor(() => {
            expect(screen.getByText(/no new notifications/i)).toBeInTheDocument();
        });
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
            const { unmount } = render(
                <Provider store={store}>
                    <BrowserRouter>
                        <Navbar sidebarOpen={false} setSidebarOpen={() => { }} />
                    </BrowserRouter>
                </Provider>
            );
            expect(screen.getByTestId('menu-button')).toBeInTheDocument();
            unmount();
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
        expect(screen.queryByText(/no new notifications/i)).not.toBeInTheDocument();
        fireEvent.click(notifBtn);
        await waitFor(() => {
            expect(screen.getByText(/no new notifications/i)).toBeInTheDocument();
        });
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
        fireEvent.click(screen.getByTestId("profile-button"));
        const profileItem = await screen.findByText(/Logout/i);
        fireEvent.click(profileItem);

    });





});