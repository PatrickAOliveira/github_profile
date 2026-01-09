import { useEffect, useState } from "react";

const Form = () => {
	const [materiaA, setMateriaA] = useState();
	const [materiaB, setMateriaB] = useState();
	const [materiaC, setMateriaC] = useState();
	const [nome, setNome] = useState("");

	useEffect(() => {
		console.log("O componente iniciou");
		return () => {
			console.log("O componente finalizou");
		};
	}, []);

	useEffect(() => {
		console.log("O estado nome mudou");
	}, [nome]);

	const getResultado = () => {
		const soma = materiaA + materiaB + materiaC;
		const media = soma / 3;

		if (media >= 7) {
			return <p>Olá {nome}, você foi aprovado</p>;
		} else {
			return <p>Olá {nome}, você foi reprovado</p>;
		}
	};

	return (
		<form>
			<ul>
				{[1, 2, 3, 4, 5].map((item) => (
					<li>{item}</li>
				))}
			</ul>
			<input
				type="text"
				placeholder="Seu nome"
				onChange={({ target }) => setNome(target["value"])}
			/>
			<input
				type="number"
				placeholder="Nota matéria A"
				onChange={(e) => setMateriaA(parseInt(e["target"].value))}
			/>
			<input
				type="number"
				placeholder="Nota matéria B"
				onChange={(e) => setMateriaB(parseInt(e["target"].value))}
			/>
			<input
				type="number"
				placeholder="Nota matéria C"
				onChange={(e) => setMateriaC(parseInt(e["target"].value))}
			/>
			{getResultado()}
		</form>
	);
};

export default Form;
