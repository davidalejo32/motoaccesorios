import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant w-full py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 px-5 md:px-16 max-w-[1280px] mx-auto">
        <div className="col-span-1 flex flex-col gap-4">
          <span className="font-display-lg text-display-lg text-primary">
            MOTOCORE
          </span>
          <p className="font-body-md text-sm text-on-surface-variant">
            Diseñado para rodar. Equipamiento premium para motociclistas que
            exigen seguridad, rendimiento y estilo.
          </p>
          <div className="flex gap-4 text-on-surface-variant">
            <a className="hover:text-primary-container transition-colors" href="#">
              <span className="material-symbols-outlined text-[20px]">public</span>
            </a>
            <a className="hover:text-primary-container transition-colors" href="#">
              <span className="material-symbols-outlined text-[20px]">share</span>
            </a>
            <a className="hover:text-primary-container transition-colors" href="#">
              <span className="material-symbols-outlined text-[20px]">mail</span>
            </a>
          </div>
        </div>
        <div className="col-span-1 flex flex-col gap-4">
          <h4 className="font-label-caps text-label-caps text-on-surface mb-2">
            TIENDA
          </h4>
          <Link className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors duration-200" href="/productos">
            Cascos
          </Link>
          <Link className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors duration-200" href="/productos">
            Chaquetas y Protecciones
          </Link>
          <Link className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors duration-200" href="/productos">
            Guantes y Botas
          </Link>
          <Link className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors duration-200" href="/productos">
            Comunicaciones
          </Link>
        </div>
        <div className="col-span-1 flex flex-col gap-4">
          <h4 className="font-label-caps text-label-caps text-on-surface mb-2">
            SERVICIO AL CLIENTE
          </h4>
          <a className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors duration-200" href="#">
            Soporte
          </a>
          <a className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors duration-200" href="#">
            Información de Envío
          </a>
          <a className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors duration-200" href="#">
            Cambios y Devoluciones
          </a>
          <a className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors duration-200" href="#">
            Guía de Tallas
          </a>
        </div>
        <div className="col-span-1 flex flex-col gap-4">
          <h4 className="font-label-caps text-label-caps text-on-surface mb-2">
            LEGAL
          </h4>
          <a className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors duration-200" href="#">
            Política de Privacidad
          </a>
          <a className="font-body-md text-sm text-on-surface-variant hover:text-primary transition-colors duration-200" href="#">
            Términos de Servicio
          </a>
          <div className="mt-auto pt-8 border-t border-surface-container-high">
            <p className="font-body-md text-[12px] text-on-surface-variant">
              &copy; 2026 MOTOCORE Engineering. David Claros Desarrollador Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
