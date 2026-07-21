import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function EmailConfirmed() {
  const navigate = useNavigate();
  const [hasSession, setHasSession] = useState<boolean | null>(null);

  useEffect(() => {
    const confirmEmail = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setHasSession(!!session);
      if (session) {
        await supabase.auth.signOut();
      }
    };

    confirmEmail();
  }, []);

  if (hasSession === null) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-shm-red" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-xl p-8 text-center">
          {hasSession ? (
            <>
              <CheckCircle className="text-green-600 mx-auto mb-4" size={56} />
              <h1 className="text-3xl font-bold text-gray-900 mb-3">E-mail confirmé !</h1>
              <p className="text-gray-600 mb-6">Votre compte est activé. Vous pouvez maintenant vous connecter.</p>
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="w-full bg-gradient-to-r from-shm-red to-shm-purple text-white font-semibold py-2 px-4 rounded-lg hover:shadow-lg transition-all duration-200"
              >
                Se connecter
              </button>
            </>
          ) : (
            <>
              <AlertCircle className="text-red-600 mx-auto mb-4" size={56} />
              <h1 className="text-3xl font-bold text-gray-900 mb-3">Lien invalide ou expiré</h1>
              <p className="text-gray-600">Veuillez vous réinscrire ou contacter l'administrateur.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
