import Card from "../../components/Card";
import Header from "../../components/Header"
import * as S from "./styles"

export default function HomeScreen() {
  return (
    <S.Container>
      <Header />
      <S.Content>
        <Card />
        <Card />
      </S.Content>
    </S.Container>
  );
}