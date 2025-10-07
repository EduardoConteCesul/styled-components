import { Image } from "react-native"
import * as S from "./styles"
import logoImg from "../../assets/Logo.png"

export default function Header() {
  return (
    <S.Header>
      <S.HeaderText>Atividade Eduardo Conte</S.HeaderText>
      <Image source={logoImg} />
    </S.Header>
  )
}