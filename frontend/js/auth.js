'use strict';

(() => {
  const ACCOUNTS_KEY = 'nature-club-lms-accounts';
  const SESSION_KEY = 'nature-club-lms-session';
  const DASHBOARDS = {
    admin: 'admin-dashboard.html',
    instructor: 'instructor-dashboard.html',
    student: 'student-dashboard.html'
  };
  const REQUIRED_ROLES = {
    'admin-dashboard.html': 'admin',
    'instructor-dashboard.html': 'instructor',
    'student-dashboard.html': 'student',
    'profile.html': 'any'
  };

  function demoAccounts() {
    return (window.NATURE_CLUB_DEMO_CREDENTIALS || []).map(account => ({
      ...account,
      name: account.role === 'admin' ? 'Nature Club Admin' : `Demo ${account.role}`,
      phone: '',
      dashboard: DASHBOARDS[account.role],
      status: 'active'
    }));
  }

  function loadAccounts() {
    let accounts = [];
    try {
      const saved = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '[]');
      if (Array.isArray(saved)) accounts = saved;
    } catch (error) {
      console.error('Unable to read saved demo accounts; using the available demo accounts for this session.', error);
    }

    let changed = false;
    const emails = new Set(accounts.map(account => account.email));
    demoAccounts().forEach(account => {
      if (!emails.has(account.email)) {
        accounts.push(account);
        changed = true;
      }
    });

    if (changed) {
      try {
        localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
      } catch (error) {
        console.error('Unable to save demo accounts in this browser.', error);
      }
    }
    return accounts;
  }

  function showMessage(form, message) {
    const element = form.querySelector('[data-auth-message]');
    if (!element) return;
    element.textContent = message;
    element.hidden = !message;
  }

  function saveSession(account) {
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify({
        email: account.email,
        name: account.name,
        role: account.role,
        dashboard: account.dashboard
      }));
      return true;
    } catch (error) {
      console.error('Unable to save the sign-in session in this browser.', error);
      return false;
    }
  }

  function updateProfile(name, email, phone, bio) {
    const session = readSession();
    const normalizedEmail = email.trim().toLowerCase();
    if (!session) return { ok: false, message: 'Your sign-in session has expired. Sign in again.' };
    if (!name.trim() || !normalizedEmail) return { ok: false, message: 'Enter your name and email address.' };
    const isSharedDemoAccount = (window.NATURE_CLUB_DEMO_CREDENTIALS || []).some(account =>
      account.email.toLowerCase() === session.email.toLowerCase()
    );
    if (isSharedDemoAccount && normalizedEmail !== session.email.toLowerCase()) {
      return { ok: false, message: 'The email for a public demo account cannot be changed. Register a personal demo account to use a different email.' };
    }

    const accounts = loadAccounts();
    const account = accounts.find(user => user.email.toLowerCase() === session.email.toLowerCase());
    if (!account) return { ok: false, message: 'The saved account could not be found in this browser.' };
    if (accounts.some(user => user !== account && user.email.toLowerCase() === normalizedEmail)) {
      return { ok: false, message: 'Another account already uses that email address.' };
    }

    const updatedSession = { ...session, name: name.trim(), email: normalizedEmail };
    account.name = updatedSession.name;
    account.email = normalizedEmail;
    account.phone = phone.trim();
    account.bio = bio.trim();

    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
      localStorage.setItem(SESSION_KEY, JSON.stringify(updatedSession));
      return { ok: true, session: updatedSession };
    } catch (error) {
      console.error('Unable to save profile changes in this browser.', error);
      return { ok: false, message: 'Profile changes could not be saved in this browser.' };
    }
  }

  function updatePassword(currentPassword, newPassword) {
    const session = readSession();
    if (!session) return { ok: false, message: 'Your sign-in session has expired. Sign in again.' };

    const accounts = loadAccounts();
    const account = accounts.find(user => user.email.toLowerCase() === session.email.toLowerCase());
    if (!account) return { ok: false, message: 'The saved account could not be found in this browser.' };
    const isSharedDemoAccount = (window.NATURE_CLUB_DEMO_CREDENTIALS || []).some(user =>
      user.email.toLowerCase() === session.email.toLowerCase()
    );
    if (isSharedDemoAccount) {
      return { ok: false, message: 'Password changes are disabled for public demo accounts. Register a personal demo account to try this feature.' };
    }
    if (account.password !== currentPassword) return { ok: false, message: 'The current password is incorrect.' };
    if (newPassword.length < 8) return { ok: false, message: 'Use at least 8 characters for the new password.' };

    account.password = newPassword;
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
      return { ok: true };
    } catch (error) {
      console.error('Unable to save the password in this browser.', error);
      return { ok: false, message: 'The password could not be saved in this browser.' };
    }
  }

  function getCurrentProfile() {
    const session = readSession();
    if (!session) return null;
    const account = loadAccounts().find(user =>
      user.email.toLowerCase() === session.email.toLowerCase()
    );
    if (!account) return null;
    return {
      name: account.name,
      email: account.email,
      phone: account.phone || '',
      bio: account.bio || '',
      role: account.role
    };
  }

  function readSession() {
    try {
      const session = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
      if (!session || !DASHBOARDS[session.role] || session.dashboard !== DASHBOARDS[session.role]) {
        return null;
      }
      return session;
    } catch (error) {
      console.error('Unable to read the saved sign-in session.', error);
      return null;
    }
  }

  function enforcePageAccess() {
    const page = location.pathname.split('/').pop().toLowerCase();
    const requiredRole = REQUIRED_ROLES[page];
    if (!requiredRole) return;

    const session = readSession();
    if (!session || (requiredRole !== 'any' && session.role !== requiredRole)) {
      window.location.replace('login.html?access=required');
      return;
    }

    document.querySelectorAll('[data-session-name]').forEach(element => {
      element.textContent = session.name;
    });
    document.querySelectorAll('[data-session-initials]').forEach(element => {
      element.textContent = session.name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase();
    });

    if (page === 'profile.html') {
      document.querySelectorAll('[data-session-name-input]').forEach(element => {
        element.value = session.name;
      });
      document.querySelectorAll('[data-session-email]').forEach(element => {
        element.value = session.email;
      });
      document.querySelectorAll('[data-session-role]').forEach(element => {
        element.textContent = session.role.charAt(0).toUpperCase() + session.role.slice(1);
      });
      document.querySelectorAll('[data-dashboard-link]').forEach(element => {
        element.href = session.dashboard;
      });
    }
  }

  function redirectToDashboard(account) {
    const dashboard = DASHBOARDS[account.role];
    if (!dashboard || !saveSession({ ...account, dashboard })) return false;
    window.location.href = dashboard;
    return true;
  }

  function handleLogin(form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const email = form.elements.email.value.trim().toLowerCase();
      const password = form.elements.password.value;
      const account = loadAccounts().find(user =>
        user.email.toLowerCase() === email && user.password === password
      );

      if (!account) {
        showMessage(form, 'The email or password is incorrect.');
        return;
      }
      if (account.status !== 'active') {
        showMessage(form, 'This account is not active. Contact the Nature Club for help.');
        return;
      }
      if (!redirectToDashboard(account)) {
        showMessage(form, 'Browser storage is unavailable, so sign-in could not be completed.');
      }
    });
  }

  function handleRegistration(form) {
    form.addEventListener('submit', event => {
      event.preventDefault();

      const formData = new FormData(form);
      const email = form.elements.email.value.trim().toLowerCase();
      const role = formData.get('role');
      const registrationRoles = ['student', 'instructor'];
      const account = {
        name: form.elements.fullname.value.trim(),
        email,
        phone: form.elements.phone.value.trim(),
        password: form.elements.password.value,
        role,
        dashboard: DASHBOARDS[role],
        status: 'active'
      };

      if (!registrationRoles.includes(role) || !account.name || !email) {
        showMessage(form, 'Enter your name and a valid email, then select Student or Instructor.');
        return;
      }

      const accounts = loadAccounts();
      if (accounts.some(user => user.email.toLowerCase() === email)) {
        showMessage(form, 'An account with this email already exists. Sign in instead.');
        return;
      }

      accounts.push(account);
      try {
        localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
      } catch {
        showMessage(form, 'Browser storage is unavailable, so your account could not be saved.');
        return;
      }

      if (!redirectToDashboard(account)) {
        showMessage(form, 'Your account was created, but browser storage is unavailable for sign-in.');
      }
    });
  }

  function init() {
    loadAccounts();
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    if (loginForm) {
      handleLogin(loginForm);
      if (new URLSearchParams(location.search).get('access') === 'required') {
        showMessage(loginForm, 'Sign in with an account for the requested dashboard.');
      }
    }
    if (registerForm) handleRegistration(registerForm);

    document.addEventListener('click', event => {
      const logoutLink = event.target.closest('[data-auth-logout]');
      if (!logoutLink || logoutLink.id === 'logout-btn') return;
      try {
        localStorage.removeItem(SESSION_KEY);
      } catch (error) {
        console.error('Unable to clear the sign-in session from this browser.', error);
      }
    });
  }

  window.NatureClubAuth = { updateProfile, updatePassword, getCurrentProfile };

  enforcePageAccess();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();