import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { AuthProvider } from '../context/AuthContext';
import { AuthGuard } from './AuthGuard';

function Protected() {
  return <p>Contenido protegido</p>;
}

describe('AuthGuard', () => {
  test('sin sesión, no muestra el contenido protegido (muestra login)', () => {
    render(
      <GoogleOAuthProvider clientId="test-client-id">
        <AuthProvider>
          <AuthGuard>
            <Protected />
          </AuthGuard>
        </AuthProvider>
      </GoogleOAuthProvider>,
    );
    expect(screen.queryByText('Contenido protegido')).not.toBeInTheDocument();
    expect(screen.getByText(/Task Manager/i)).toBeInTheDocument();
  });
});
