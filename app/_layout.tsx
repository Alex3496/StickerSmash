import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
    return (
        <>
            <StatusBar style="light" />
            <Stack>
                <Stack.Screen
                    name="(tabs)"
                    options={{ headerShown: false }}
                />
                {/*<Stack.Screen
                name="+not-found"
                options={{ title: "Not Found" }}
                />*/}
            </Stack>
        </>
    );
}

/**
 *  Con solo <Stack />:

    Expo Router automáticamente:

    Detecta todos los archivos en app
    Los convierte en rutas navegables
    Genera las pantallas por ti
    ¿Por qué definir <Stack.Screen> entonces?

    Para personalizar cada pantalla:

    Títulos personalizados - Como estás haciendo con title: "Home" y title: "About"
    Opciones de header - Ocultar header, botones personalizados, colores
    Comportamiento - Modales, presentación, gestos
    Ocultar rutas - Con href: null para archivos que no quieres navegables

    Tambien se puede usar en la misma vista como por ejemplo en el +not-found.tsx para personalizar la pantalla de error 404
 */
