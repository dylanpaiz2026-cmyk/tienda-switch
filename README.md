# Mi tienda Switch

## 1. Firebase (console.firebase.google.com)
1. Crea un proyecto y agrega una **app web** (icono `</>`).
2. Copia `apiKey`, `authDomain`, `projectId` y `appId` en `firebaseConfig` dentro de `index.html`.
3. En **Authentication > Método de acceso**, activa **Google**.
4. En **Firestore Database**, crea la base de datos en modo producción.
5. En la pestaña **Reglas**, pega esto y pulsa **Publicar**:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /usuarios/{uid}/{documento=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

Con estas reglas cada persona solo ve sus propios datos.

## 2. GitHub Pages
1. Crea un repositorio y sube todos los archivos (`index.html`, `manifest.json`, `sw.js`, los dos íconos y `README.md`).
2. Ve a **Settings > Pages**, elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`.
3. En Firebase, **Authentication > Configuración > Dominios autorizados**, agrega `TU_USUARIO.github.io`.
4. Abre `https://TU_USUARIO.github.io/NOMBRE_DEL_REPOSITORIO/`.

## Cómo se calcula
- Ganancia = venta − (compra + gastos)
- Porcentaje sobre costo = ganancia ÷ (compra + gastos) × 100
- Margen = ganancia ÷ venta × 100

## 3. Instalar en el celular
- Android (Chrome): abre tu enlace, menú ⋮ > **Instalar app** o **Agregar a la pantalla principal**.
- iPhone (Safari): botón Compartir > **Agregar a inicio**.
