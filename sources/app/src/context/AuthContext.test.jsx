import { render, screen } from '@testing-library/react';
import { describe, expect, test, beforeEach } from 'vitest';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { AuthProvider, useAuth } from './AuthContext';

// JWT de prueba (header.payload.signature) con un payload controlado codificado en base64url.
function fakeJwt(payload) {
  const base64url = (obj) =>
    btoa(JSON.stringify(obj)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `${base64url({ alg: 'none' })}.${base64url(payload)}.sig`;
}

function Probe() {
  const { isAuthenticated, user } = useAuth();
  return <p>{isAuthenticated ? `OK:${user.email}` : 'NO_SESSION'}</p>;
}

function renderWithProvider() {
  render(
    <GoogleOAuthProvider clientId="test-client-id">
      <AuthProvider>
        <Probe />
      </AuthProvider>
    </GoogleOAuthProvider>,
  );
}

describe('AuthContext — persistencia de sesión (pedido tras QA)', () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  test('sin token guardado, no hay sesión', () => {
    renderWithProvider();
    expect(screen.getByText('NO_SESSION')).toBeInTheDocument();
  });

  test('con un token válido guardado (simula recarga de página), restaura la sesión', () => {
    const nowSeconds = Math.floor(Date.now() / 1000);
    const token = fakeJwt({ sub: 'u1', name: 'Ana', email: 'ana@example.com', exp: nowSeconds + 3600 });
    sessionStorage.setItem('taskmanager.idToken', token);

    renderWithProvider();

    expect(screen.getByText('OK:ana@example.com')).toBeInTheDocument();
  });

  test('con un token vencido guardado, NO restaura la sesión y limpia el storage', () => {
    const nowSeconds = Math.floor(Date.now() / 1000);
    const token = fakeJwt({ sub: 'u1', name: 'Ana', email: 'ana@example.com', exp: nowSeconds - 10 });
    sessionStorage.setItem('taskmanager.idToken', token);

    renderWithProvider();

    expect(screen.getByText('NO_SESSION')).toBeInTheDocument();
    expect(sessionStorage.getItem('taskmanager.idToken')).toBeNull();
  });
});
