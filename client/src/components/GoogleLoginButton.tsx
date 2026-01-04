/**
 * GoogleLoginButton - Botão de login com Google
 * Integra Google OAuth para auto-preenchimento de email/nome
 */

import { GoogleLogin, CredentialResponse } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import { toast } from 'sonner';

interface GoogleLoginButtonProps {
  onSuccess: (email: string, name: string) => void;
  onError?: (error: string) => void;
}

interface DecodedToken {
  email: string;
  name: string;
  picture?: string;
  email_verified?: boolean;
}

export function GoogleLoginButton({ onSuccess, onError }: GoogleLoginButtonProps) {
  const handleSuccess = (credentialResponse: CredentialResponse) => {
    try {
      if (!credentialResponse.credential) {
        throw new Error('No credential received');
      }

      // Decodificar JWT
      const decoded = jwtDecode<DecodedToken>(credentialResponse.credential);

      if (!decoded.email || !decoded.name) {
        throw new Error('Missing email or name in token');
      }

      // Chamar callback com email e nome
      onSuccess(decoded.email, decoded.name);
      toast.success('Login com Google realizado com sucesso!');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erro ao fazer login com Google';
      console.error('Google login error:', errorMessage);
      onError?.(errorMessage);
      toast.error(errorMessage);
    }
  };

  const handleError = () => {
    const errorMessage = 'Erro ao fazer login com Google';
    onError?.(errorMessage);
    toast.error(errorMessage);
  };

  return (
    <div className="w-full">
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={handleError}
        theme="filled_blue"
        size="large"
        text="signin_with"
      />
    </div>
  );
}
