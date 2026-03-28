import { ImageSourcePropType } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from "react-native-reanimated";
type Props = {
    imageSize: number;
    stickerSource: ImageSourcePropType | undefined;
};

export default function EmojiSticker({ imageSize, stickerSource }: Props) {
    if (!stickerSource) return null;

    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);
    const scaleImage = useSharedValue(imageSize);

    const doubleTap = Gesture.Tap()
        .numberOfTaps(2)
        .onStart(() => {
            if (scaleImage.value !== imageSize * 2) {
                scaleImage.value = scaleImage.value * 2;
            } else {
                scaleImage.value = Math.round(scaleImage.value / 2);
            }
        });

    const imageStyle = useAnimatedStyle(() => {
        return {
            width: withSpring(scaleImage.value),
            height: withSpring(scaleImage.value),
        };
    });

    const drag = Gesture.Pan().onChange((event) => {
        translateX.value += event.changeX;
        translateY.value += event.changeY;
    });
    const containerStyle = useAnimatedStyle(() => {
        return {
            transform: [
                {
                    translateX: translateX.value,
                },
                {
                    translateY: translateY.value,
                },
            ],
        };
    });
    return (
        <GestureDetector gesture={drag}>
            <Animated.View
                style={[
                    containerStyle,
                    {
                        top: -350,
                        maxWidth: imageSize * 2,
                    },
                ]}
            >
                <GestureDetector gesture={doubleTap}>
                    <Animated.Image
                        source={stickerSource}
                        resizeMode="contain"
                        style={imageStyle}
                    />
                </GestureDetector>
            </Animated.View>
        </GestureDetector>
    );
}

/*

https://docs.expo.dev/tutorial/gestures/

useSharedValue es un hook de Reanimated que nos permite crear valores animados que pueden ser compartidos entre la lógica de animación 
y los estilos animados. En este caso, estamos creando un valor compartido llamado scaleImage que se inicializa con el valor de imageSize. 
Este valor se puede actualizar dinámicamente durante la animación para escalar la imagen del sticker. Eveita renderizados innecesarios 
al permitir que los valores animados se actualicen sin necesidad de volver a renderizar el componente completo.

useAnimatedStyle es otro hook de Reanimated que nos permite crear estilos animados basados en los valores compartidos.
 En este caso, estamos creando un estilo animado llamado imageStyle que ajusta el ancho y la altura de la imagen del sticker 
 según el valor de scaleImage. Al usar withSpring, estamos aplicando una animación de resorte para que el cambio de tamaño sea suave y natural.


*/
