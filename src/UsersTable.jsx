import { useState, useEffect } from "react";

function UsersTable() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const [editId, setEditId] = useState(null);
    const [editForm, setEditForm] = useState({
        name: "",
        avatar: "",
        createdAt: "",
    });

    // Auto-fill today's date
    const today = new Date().toISOString().split("T")[0];

    const [newUser, setNewUser] = useState({
        name: "",
        avatar: "",
        createdAt: today,
    });

    useEffect(() => {
        fetch("https://68a04cea6e38a02c58184c4b.mockapi.io/users")
            .then((res) => res.json())
            .then((data) => {
                setUsers(data);
                setLoading(false);
            });
    }, []);

    const deleteUser = (id) => {
        setUsers(users.filter((user) => user.id !== id));
    };

    const startEdit = (user) => {
        setEditId(user.id);
        setEditForm({
            name: user.name,
            avatar: user.avatar,
            createdAt: user.createdAt,
        });
    };

    const saveEdit = (id) => {
        const updated = users.map((user) =>
            user.id === id
                ? {
                      ...user,
                      name: editForm.name,
                      avatar: editForm.avatar,
                      createdAt: editForm.createdAt,
                  }
                : user
        );
        setUsers(updated);
        setEditId(null);
    };

    const cancelEdit = () => setEditId(null);

    // ---------------------
    // ADD USER (AUTO DATE)
    // ---------------------
    const addUser = () => {
        if (!newUser.name || !newUser.avatar) {
            alert("Name & avatar are required");
            return;
        }

        const newId =
            users.length > 0 ? Number(users[users.length - 1].id) + 1 : 1;

        const userObject = {
            id: newId,
            name: newUser.name,
            avatar: newUser.avatar,
            createdAt: newUser.createdAt || today,
        };

        setUsers([...users, userObject]);

        // Reset form
        setNewUser({
            name: "",
            avatar: "",
            createdAt: today,
        });
    };

    if (loading) return <h2>Loading...</h2>;

    return (
        <div style={{ width: "100%" }}>
            <div className="flex flex-col justify-center items-center bg-sky-300 border-2 border-sky-800 my-3 p-3">
                <h2 className="text-2xl font-bold mb-2 text-sky-950">
                    Add New User
                </h2>

                <div className=" flex justify-center items-center gap-1">
                    <input
                        className="w-60 p-3 border border-white rounded-xl 
                        focus:outline-none focus:ring-2 focus:ring-blue-500 
                        placeholder-gray-900 shadow-sm"
                        placeholder="Name"
                        value={newUser.name}
                        onChange={(e) =>
                            setNewUser({ ...newUser, name: e.target.value })
                        }
                    />

                    <input
                        className="w-37 p-3 border border-white rounded-xl 
                        focus:outline-none focus:ring-2 focus:ring-blue-500 
                        placeholder-gray-900 shadow-sm"
                        placeholder="Avatar URL"
                        value={newUser.avatar}
                        onChange={(e) =>
                            setNewUser({ ...newUser, avatar: e.target.value })
                        }
                    />

                    <input
                        className="p-3 border border-white rounded-xl 
                        focus:outline-none focus:ring-2 focus:ring-blue-500 
                        placeholder-gray-400 shadow-sm"
                        type="date"
                        value={newUser.createdAt}
                        onChange={(e) =>
                            setNewUser({
                                ...newUser,
                                createdAt: e.target.value,
                            })
                        }
                    />

                    <button
                        className=" bg-sky-600 px-3 py-3 rounded-xl m-2 text-white font-bold"
                        onClick={addUser}
                    >
                        Add User
                    </button>
                </div>
            </div>

            <table className="w-350 border-separate border-2 border-sky-900 border-spacing-1">
                <thead>
                    <tr>
                        <th className="border-2 border-sky-950 p-1 bg-sky-950 text-white">
                            ID
                        </th>
                        <th className="border-2 border-sky-950 p-1 bg-sky-950 text-white">
                            Name
                        </th>
                        <th className="border-2 border-sky-950 p-1 bg-sky-950 text-white">
                            Avatar
                        </th>
                        <th className="border-2 border-sky-950 p-1 bg-sky-950 text-white">
                            CreatedAt
                        </th>
                        <th className="border-2 border-sky-950 p-1 bg-sky-950 text-white">
                            Actions
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td className="border-2 border-sky-900 p-1 ">
                                {user.id}
                            </td>

                            {editId === user.id ? (
                                <>
                                    <td className="border-2 border-sky-900 p-1 bg-blue-500/30 text-red-600 font-bold">
                                        <input
                                            value={editForm.name}
                                            onChange={(e) =>
                                                setEditForm({
                                                    ...editForm,
                                                    name: e.target.value,
                                                })
                                            }
                                        />
                                    </td>

                                    <td className="border-2 border-sky-900 p-1 bg-blue-500/30 text-red-600 font-bold">
                                        <input
                                            value={editForm.avatar}
                                            onChange={(e) =>
                                                setEditForm({
                                                    ...editForm,
                                                    avatar: e.target.value,
                                                })
                                            }
                                        />
                                    </td>

                                    <td className="border-2 border-sky-900 p-1 bg-blue-500/30 text-red-600 font-bold">
                                        <input
                                            type="date"
                                            value={editForm.createdAt}
                                            onChange={(e) =>
                                                setEditForm({
                                                    ...editForm,
                                                    createdAt: e.target.value,
                                                })
                                            }
                                        />
                                    </td>

                                    <td className="border-2 border-sky-900 p-1 ">
                                        <button
                                            className="bg-red-700 px-3 py-1 rounded-xl m-2 text-white font-bold"
                                            onClick={() => saveEdit(user.id)}
                                        >
                                            Save
                                        </button>
                                        <button
                                            className="bg-red-700 px-3 py-1 rounded-xl m-2 text-white font-bold"
                                            onClick={cancelEdit}
                                        >
                                            Cancel
                                        </button>
                                    </td>
                                </>
                            ) : (
                                <>
                                    <td className="border-2 border-sky-900 p-1 ">
                                        {user.name}
                                    </td>

                                    <td className="border-2 border-sky-900 p-1 ">
                                        <img
                                            src={user.avatar}
                                            alt={user.name}
                                            width="60"
                                            style={{ borderRadius: "8px" }}
                                        />
                                    </td>

                                    <td className="border-2 border-sky-900 p-1 ">
                                        {user.createdAt}
                                    </td>

                                    <td className="border-2 border-sky-900 p-1 ">
                                        <button
                                            className="bg-sky-600 px-3 py-1 rounded-xl m-2 text-white font-bold"
                                            onClick={() => startEdit(user)}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            className="bg-sky-600 px-3 py-1 rounded-xl m-2 text-white font-bold"
                                            onClick={() => deleteUser(user.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default UsersTable;
