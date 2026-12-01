import React from 'react';
import { X, ShieldCheck, FileText } from 'lucide-react';

interface LegalModalProps {
  isOpen: boolean;
  type: 'terms' | 'privacy' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ isOpen, type, onClose }) => {
  if (!isOpen || !type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
      <div
        className="relative w-full max-w-3xl bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 text-slate-800 shadow-2xl max-h-[85vh] overflow-y-auto"
        role="dialog"
        aria-modal="true"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition cursor-pointer"
          aria-label="Cerrar modal legal"
        >
          <X className="w-5 h-5" />
        </button>

        {type === 'terms' ? (
          <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#EBF4FC] text-[#1D9492] border border-[#B1D8F7] flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 font-['Outfit',sans-serif]">Términos y Condiciones de Servicio</h3>
                <p className="text-xs text-slate-500">Última actualización: Enero 2026</p>
              </div>
            </div>

            <p>
              Bienvenido a <strong>Fiamas</strong>. Al descargar, acceder o utilizar nuestras aplicaciones móviles (Fiamas Tendero y Fiamas Clientes), aceptas cumplir con los siguientes términos y condiciones diseñados para proteger tanto a comerciantes como a sus clientes.
            </p>

            <h4 className="text-sm font-bold text-slate-900 pt-2">1. Objeto del Ecosistema</h4>
            <p>
              Fiamas es una herramienta de gestión comercial para bodegas y pequeños negocios que permite registrar fiados, productos e inventario, controlar límites de crédito, vincular clientes con código QR, evaluar el score de pagador (0 a 100), exportar reportes en PDF y operar sin internet. Fiamas actúa únicamente como facilitador tecnológico de registro interno, no como entidad bancaria ni prestamista.
            </p>

            <h4 className="text-sm font-bold text-slate-900 pt-2">2. Comprobantes y Validez Tributaria (SUNAT)</h4>
            <p>
              Los vouchers, comprobantes de pago y reportes descargados en PDF son de uso estrictamente informativo y administrativo. <strong>Fiamas no emite comprobantes de pago ni facturas electrónicas válidas ante la SUNAT.</strong>
            </p>

            <h4 className="text-sm font-bold text-slate-900 pt-2">3. Responsabilidad de los Datos y Uso Interno</h4>
            <p>
              Eres responsable de mantener la confidencialidad de tus credenciales y de la exactitud de los montos, productos y datos de clientes ingresados. Declaras contar con el consentimiento de tus clientes para registrar su contacto y saldos con fines informativos.
            </p>

            <h4 className="text-sm font-bold text-slate-900 pt-2">4. Disponibilidad, Modo Offline y Función Premium</h4>
            <p>
              Fiamas permite trabajar sin internet mediante almacenamiento local en tu dispositivo. La sincronización de respaldo en la nube forma parte de la función Premium. Para consultas o soporte puedes escribirnos a <a href="mailto:soporte@fiamas.com" className="text-[#1D9492] underline">soporte@fiamas.com</a>.
            </p>
          </div>
        ) : (
          <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#EBF4FC] text-[#1D9492] border border-[#B1D8F7] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 font-['Outfit',sans-serif]">Política y Aviso de Privacidad</h3>
                <p className="text-xs text-slate-500">Protección estricta de datos comerciales</p>
              </div>
            </div>

            <p>
              En <strong>Fiamas</strong> entendemos que los fiados representan el corazón y la confianza de tu tienda de barrio. Nos comprometemos solemnemente a proteger la confidencialidad de tus datos y los de tus clientes.
            </p>

            <h4 className="text-sm font-bold text-slate-900 pt-2">1. Información que recopilamos</h4>
            <p>
              Recopilamos únicamente los datos necesarios para la prestación del servicio: nombre del negocio, número de teléfono del tendero, nombres de pila o apodos de clientes para su libreta digital, números de teléfono para el envío consentido de recibos de WhatsApp y montos de transacciones.
            </p>

            <h4 className="text-sm font-bold text-slate-900 pt-2">2. Uso exclusivo de los datos</h4>
            <p>
              <strong>Nunca vendemos, alquilamos ni compartimos</strong> la información de tus clientes ni tus saldos con terceros, agencias de publicidad o entidades de cobranza externa. Tus registros son propiedad exclusiva de tu negocio.
            </p>

            <h4 className="text-sm font-bold text-slate-900 pt-2">3. Seguridad y Encriptación</h4>
            <p>
              Todas las comunicaciones entre la aplicación móvil, el panel web y nuestras bases de datos PostgreSQL están protegidas mediante protocolos SSL/TLS, contraseñas con hash bcrypt y tokens de autenticación JWT de alta seguridad.
            </p>

            <h4 className="text-sm font-bold text-slate-900 pt-2">4. Derechos del Titular</h4>
            <p>
              Puedes solicitar la exportación completa de tus registros a formatos universales (Excel, PDF) o la eliminación definitiva de tu cuenta y base de datos en cualquier momento escribiendo a privacidad@fiamas.com.
            </p>
          </div>
        )}

        <div className="mt-8 pt-4 border-t border-slate-200 text-right">
          <button
            onClick={onClose}
            className="bg-[#1D9492] hover:bg-[#177977] text-white font-bold px-6 py-2.5 rounded-xl text-xs sm:text-sm transition cursor-pointer"
          >
            Entendido y Aceptado
          </button>
        </div>
      </div>
    </div>
  );
};
