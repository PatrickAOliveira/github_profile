import Profile from "./components/Profile";
import Form from "./components/Form";
import ReposList from "./components/ReposList";
import { useState } from "react";

function App() {
	const [usuario, setUsuario] = useState("");

	return (
		<div>
			<input type="text" onBlur={(e) => setUsuario(e["target"].value)} />
			{/* <Form /> */}
			{usuario["length"] > 4 && (
				<div>
					<Profile usuario={usuario} />
					<ReposList usuario={usuario} />
				</div>
			)}
		</div>
	);
}

export default App;
