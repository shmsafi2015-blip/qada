import { MailCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function EmailSent() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-xl p-8 animate-fade-in text-center">
          <MailCheck className="text-shm-red mx-auto mb-4" size={56} />
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Un e-mail de confirmation a été envoyé</h1>
          <p className="text-gray-600 mb-6">
            Veuillez vérifier votre boîte mail et cliquer sur le lien de confirmation pour activer votre compte. Une fois confirmé, vous pourrez vous connecter.
          </p>
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="w-full bg-gradient-to-r from-shm-red to-shm-purple text-white font-semibold py-2 px-4 rounded-lg hover:shadow-lg transition-all duration-200"
          >
            Retour à la connexion
          </button>
        </div>
      </div>
    </div>
  );
}
