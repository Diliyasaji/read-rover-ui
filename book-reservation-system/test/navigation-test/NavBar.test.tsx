import '@testing-library/jest-dom';
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import Navbar from '../../src/components/layout/Navigation/NavBar';

const mockNavigate = jest.fn();

jest.mock('react-router-dom', () => ({
    ...jest.requireActual('react-router-dom'),
    useNavigate: () => mockNavigate,
}));

// Mock user context once at top level
const mockUser = {
    user: {
        role: 'user', // default role, override in tests below
        name: 'John Doe',
        email: 'john@example.com',
    },
};

jest.mock('../UserContext', () => ({
    useUser: () => mockUser,
}));

const renderNavbar = (
    sidebarOpen = false,
    setSidebarOpen = jest.fn()
) => {
    return render(
        <BrowserRouter>
            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        </BrowserRouter>
    );
};

describe('Navbar', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('renders the title and subtitle', () => {
        renderNavbar();

        expect(screen.getByText(/ReadRover/i)).toBeInTheDocument();
        expect(screen.getByText(/Student Portal/i)).toBeInTheDocument();
    });

    test('clicking the title navigates home', () => {
        renderNavbar();

        const titleButton = screen.getByTestId('title-button');
        fireEvent.click(titleButton);

        expect(mockNavigate).toHaveBeenCalledWith('/');
    });

    test('menu button toggles sidebar for admin user', () => {
        // Override role to admin for this test
        mockUser.user.role = 'admin';
        const mockSetSidebarOpen = jest.fn();
        renderNavbar(false, mockSetSidebarOpen);

        const menuButton = screen.getByTestId('menu-button');
        fireEvent.click(menuButton);

        expect(mockSetSidebarOpen).toHaveBeenCalledTimes(1);
        expect(mockSetSidebarOpen).toHaveBeenCalledWith(expect.any(Function));

        // Reset role to user after test
        mockUser.user.role = 'user';
    });

    test('menu button is NOT rendered for regular users', () => {
        mockUser.user.role = 'user';
        renderNavbar(false, jest.fn());

        expect(screen.queryByTestId('menu-button')).toBeNull();
    });

    test('notifications menu opens and displays notifications', () => {
        renderNavbar();

        const notifButton = screen.getByTestId('notif-button');
        fireEvent.click(notifButton);

        expect(screen.getByText('No new notifications')).toBeInTheDocument();
    });

    test('notifications menu closes on Escape key press', async () => {
        renderNavbar();

        fireEvent.click(screen.getByTestId('notif-button'));
        const menu = screen.getByRole('menu');

        fireEvent.keyDown(menu, { key: 'Escape', code: 'Escape' });

        await waitFor(() => {
            expect(screen.queryByText('No new notifications')).not.toBeInTheDocument();
        });
    });

    test('user profile menu opens and displays user info', () => {
        renderNavbar();

        fireEvent.click(screen.getByTestId('profile-button'));

        expect(screen.getByText('John Doe')).toBeInTheDocument();
        expect(screen.getByText('john@example.com')).toBeInTheDocument();
    });

    test('logout from profile menu triggers navigation to login', () => {
        renderNavbar();

        fireEvent.click(screen.getByTestId('profile-button'));

        const logoutItem = screen.getByText(/logout/i);
        fireEvent.click(logoutItem);

        expect(mockNavigate).toHaveBeenCalledWith('/login');
    });

    test('drawer shows menu items and navigates when sidebarOpen is true and user is admin', () => {
        mockUser.user.role = 'admin';
        renderNavbar(true, jest.fn());

        const homeButton = screen.getByText('Home');
        fireEvent.click(homeButton);
        expect(mockNavigate).toHaveBeenCalledWith('/');

        const manageBooksButton = screen.getByText('Manage Books');
        fireEvent.click(manageBooksButton);
        expect(mockNavigate).toHaveBeenCalledWith('/ManageBooks');

        const reportsButton = screen.getByText('Reports & Analytics');
        fireEvent.click(reportsButton);
        expect(mockNavigate).toHaveBeenCalledWith('/Reports');

        const reservationsButton = screen.getByText('Reservation Overview');
        fireEvent.click(reservationsButton);
        expect(mockNavigate).toHaveBeenCalledWith('/Reservations');

        mockUser.user.role = 'user'; // reset role after test
    });

    test('drawer does not render its contents when sidebarOpen is false', () => {
        mockUser.user.role = 'admin';
        renderNavbar(false, jest.fn());

        expect(screen.getByText('Home')).not.toBeVisible();
        expect(screen.getByText('Manage Books')).not.toBeVisible();

        mockUser.user.role = 'user';
    });


    test('closes profile menu when Escape is pressed', async () => {
        renderNavbar();

        fireEvent.click(screen.getByTestId('profile-button'));
        const menu = screen.getByRole('menu');

        fireEvent.keyDown(menu, { key: 'Escape', code: 'Escape' });

        await waitFor(() => {
            expect(screen.queryByText('John Doe')).not.toBeInTheDocument();
        });
    });

    test('tabbing through Navbar buttons moves focus in correct order', async () => {
        const user = userEvent.setup();

        mockUser.user.role = 'admin';
        renderNavbar(true, jest.fn());

        const menuButton = screen.getByTestId('menu-button');
        const titleButton = screen.getByTestId('title-button');
        const notifButton = screen.getByTestId('notif-button');
        const profileButton = screen.getByTestId('profile-button');

        // Use userEvent to focus
        await user.click(menuButton);
        expect(menuButton).toHaveFocus();

        await user.tab();
        expect(titleButton).toHaveFocus();

        await user.tab();
        expect(notifButton).toHaveFocus();

        await user.tab();
        expect(profileButton).toHaveFocus();

        mockUser.user.role = 'user';
    });

    test('admin sidebar icon is visible for admin users', () => {
        mockUser.user.role = 'admin';
        renderNavbar();
        expect(screen.getByTestId('menu-button')).toBeInTheDocument();
    });
    test('admin sidebar icon is hidden for regular users', () => {
        mockUser.user.role = 'user';
        renderNavbar();
        expect(screen.queryByTestId('menu-button')).not.toBeInTheDocument();
    });
    test('sidebar collapse and expand toggles sidebar', () => {
        mockUser.user.role = 'admin';
        const setSidebarOpen = jest.fn();
        renderNavbar(true, setSidebarOpen);

        const menuButton = screen.getByTestId('menu-button');
        fireEvent.click(menuButton);

        expect(setSidebarOpen).toHaveBeenCalledTimes(1);
    });
    test('logout button redirects to login page', () => {
        mockUser.user.role = 'admin';
        renderNavbar();

        fireEvent.click(screen.getByTestId('profile-button'));
        fireEvent.click(screen.getByText(/logout/i));

        expect(mockNavigate).toHaveBeenCalledWith('/login');
    });









});
