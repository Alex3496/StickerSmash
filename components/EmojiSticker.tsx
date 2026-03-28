import { Image } from "expo-image";
import { ImageSourcePropType, View } from "react-native";

type Props = {
    imageSize: number;
    stickerSource: ImageSourcePropType | undefined;
};

export default function EmojiSticker({ imageSize, stickerSource }: Props) {
    if (!stickerSource) return null;
    return (
        <View style={{ top: -350 }}>
            <Image
                source={stickerSource}
                style={{ width: imageSize, height: imageSize }}
            />
        </View>
    );
}
