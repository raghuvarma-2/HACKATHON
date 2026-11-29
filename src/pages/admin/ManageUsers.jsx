import {
  Search,
  Users,
  UserCheck,
  UserX,
  GraduationCap,
  ShieldCheck,
  Edit3,
  Trash2,
  MoreVertical
} from "lucide-react";

import { useState } from "react";

function ManageUsers() {

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Ananya Rao",
      email: "ananya@example.com",
      role: "STUDENT",
      status: "ACTIVE",
      joined: "26 Aug 2026"
    },
    {
      id: 2,
      name: "Rahul Kumar",
      email: "rahul@example.com",
      role: "STUDENT",
      status: "ACTIVE",
      joined: "25 Aug 2026"
    },
    {
      id: 3,
      name: "Sneha Patel",
      email: "sneha@example.com",
      role: "STUDENT",
      status: "ACTIVE",
      joined: "24 Aug 2026"
    },
    {
      id: 4,
      name: "Dr. Sarah Wilson",
      email: "sarah@example.com",
      role: "INSTRUCTOR",
      status: "ACTIVE",
      joined: "22 Aug 2026"
    },
    {
      id: 5,
      name: "Michael Brown",
      email: "michael@example.com",
      role: "INSTRUCTOR",
      status: "PENDING",
      joined: "21 Aug 2026"
    },
    {
      id: 6,
      name: "James Anderson",
      email: "james@example.com",
      role: "STUDENT",
      status: "INACTIVE",
      joined: "18 Aug 2026"
    },
    {
      id: 7,
      name: "Priya Sharma",
      email: "priya@example.com",
      role: "INSTRUCTOR",
      status: "ACTIVE",
      joined: "17 Aug 2026"
    },
    {
      id: 8,
      name: "David Miller",
      email: "david@example.com",
      role: "STUDENT",
      status: "ACTIVE",
      joined: "15 Aug 2026"
    }
  ]);


  const filteredUsers = users.filter((user) => {

    const searchText = search.toLowerCase();

    const matchesSearch =
      user.name.toLowerCase().includes(searchText) ||
      user.email.toLowerCase().includes(searchText);

    const matchesRole =
      roleFilter === "ALL" ||
      user.role === roleFilter;

    const matchesStatus =
      statusFilter === "ALL" ||
      user.status === statusFilter;

    return (
      matchesSearch &&
      matchesRole &&
      matchesStatus
    );
  });


  const deleteUser = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) {
      return;
    }

    setUsers(
      users.filter(
        (user) => user.id !== id
      )
    );
  };


  const toggleStatus = (id) => {

    setUsers(
      users.map((user) => {

        if (user.id !== id) {
          return user;
        }

        return {
          ...user,
          status:
            user.status === "ACTIVE"
              ? "INACTIVE"
              : "ACTIVE"
        };
      })
    );
  };


  const activeUsers = users.filter(
    (user) => user.status === "ACTIVE"
  ).length;

  const studentCount = users.filter(
    (user) => user.role === "STUDENT"
  ).length;

  const instructorCount = users.filter(
    (user) => user.role === "INSTRUCTOR"
  ).length;

  const pendingUsers = users.filter(
    (user) => user.status === "PENDING"
  ).length;


  return (
    <main className="manage-users-page">

      {/* HEADER */}

      <section className="manage-users-header">

        <div>

          <span className="page-label">
            USER MANAGEMENT
          </span>

          <h1>
            Manage Users
          </h1>

          <p>
            View, manage and control all platform users.
          </p>

        </div>


        <div className="manage-users-header-icon">
          <ShieldCheck size={24} />
        </div>

      </section>


      {/* STATISTICS */}

      <section className="manage-users-stats">

        <div className="manage-user-stat-card">

          <div className="manage-user-stat-icon blue">
            <Users size={21} />
          </div>

          <div>

            <span>
              Total Users
            </span>

            <strong>
              {users.length}
            </strong>

          </div>

        </div>


        <div className="manage-user-stat-card">

          <div className="manage-user-stat-icon green">
            <UserCheck size={21} />
          </div>

          <div>

            <span>
              Active Users
            </span>

            <strong>
              {activeUsers}
            </strong>

          </div>

        </div>


        <div className="manage-user-stat-card">

          <div className="manage-user-stat-icon purple">
            <GraduationCap size={21} />
          </div>

          <div>

            <span>
              Students
            </span>

            <strong>
              {studentCount}
            </strong>

          </div>

        </div>


        <div className="manage-user-stat-card">

          <div className="manage-user-stat-icon orange">
            <UserCheck size={21} />
          </div>

          <div>

            <span>
              Instructors
            </span>

            <strong>
              {instructorCount}
            </strong>

          </div>

        </div>


        <div className="manage-user-stat-card">

          <div className="manage-user-stat-icon red">
            <UserX size={21} />
          </div>

          <div>

            <span>
              Pending
            </span>

            <strong>
              {pendingUsers}
            </strong>

          </div>

        </div>

      </section>


      {/* SEARCH / FILTER */}

      <section className="manage-users-tools">

        <div className="manage-users-search">

          <Search size={18} />

          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />

        </div>


        <div className="manage-users-filter-group">

          <select
            value={roleFilter}
            onChange={(event) =>
              setRoleFilter(event.target.value)
            }
          >
            <option value="ALL">
              All Roles
            </option>

            <option value="STUDENT">
              Students
            </option>

            <option value="INSTRUCTOR">
              Instructors
            </option>
          </select>


          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value)
            }
          >
            <option value="ALL">
              All Status
            </option>

            <option value="ACTIVE">
              Active
            </option>

            <option value="INACTIVE">
              Inactive
            </option>

            <option value="PENDING">
              Pending
            </option>
          </select>

        </div>

      </section>


      {/* USER TABLE */}

      <section className="manage-users-panel">

        <div className="manage-users-panel-header">

          <div>

            <h2>
              Platform Users
            </h2>

            <p>
              {filteredUsers.length} users found
            </p>

          </div>

        </div>


        <div className="manage-users-table-wrapper">

          <table className="manage-users-table">

            <thead>

              <tr>

                <th>
                  USER
                </th>

                <th>
                  ROLE
                </th>

                <th>
                  STATUS
                </th>

                <th>
                  JOINED
                </th>

                <th>
                  ACTIONS
                </th>

              </tr>

            </thead>


            <tbody>

              {filteredUsers.map(
                (user) => (

                  <tr key={user.id}>

                    {/* USER */}

                    <td>

                      <div className="admin-managed-user">

                        <div className="admin-managed-avatar">
                          {user.name.charAt(0)}
                        </div>

                        <div>

                          <strong>
                            {user.name}
                          </strong>

                          <span>
                            {user.email}
                          </span>

                        </div>

                      </div>

                    </td>


                    {/* ROLE */}

                    <td>

                      <span
                        className={
                          user.role === "STUDENT"
                            ? "managed-role student"
                            : "managed-role instructor"
                        }
                      >

                        {user.role === "STUDENT" ? (
                          <GraduationCap size={13} />
                        ) : (
                          <ShieldCheck size={13} />
                        )}

                        {user.role}

                      </span>

                    </td>


                    {/* STATUS */}

                    <td>

                      <span
                        className={
                          user.status === "ACTIVE"
                            ? "managed-status active"
                            : user.status === "PENDING"
                            ? "managed-status pending"
                            : "managed-status inactive"
                        }
                      >
                        {user.status}
                      </span>

                    </td>


                    {/* JOINED */}

                    <td>

                      <span className="managed-joined">
                        {user.joined}
                      </span>

                    </td>


                    {/* ACTIONS */}

                    <td>

                      <div className="managed-user-actions">

                        <button
                          className="managed-action edit"
                          title="Edit User"
                          onClick={() =>
                            alert(
                              `Edit ${user.name} - Backend will be connected later.`
                            )
                          }
                        >
                          <Edit3 size={15} />
                        </button>


                        <button
                          className="managed-action status"
                          title={
                            user.status === "ACTIVE"
                              ? "Deactivate User"
                              : "Activate User"
                          }
                          onClick={() =>
                            toggleStatus(user.id)
                          }
                        >
                          {user.status === "ACTIVE" ? (
                            <UserX size={15} />
                          ) : (
                            <UserCheck size={15} />
                          )}
                        </button>


                        <button
                          className="managed-action delete"
                          title="Delete User"
                          onClick={() =>
                            deleteUser(user.id)
                          }
                        >
                          <Trash2 size={15} />
                        </button>


                        <button
                          className="managed-action more"
                          title="More Options"
                          onClick={() =>
                            alert(
                              "More user options will be connected later."
                            )
                          }
                        >
                          <MoreVertical size={15} />
                        </button>

                      </div>

                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>


          {filteredUsers.length === 0 && (

            <div className="manage-users-empty">

              <Users size={42} />

              <h3>
                No users found
              </h3>

              <p>
                Try changing your search or filters.
              </p>

            </div>

          )}

        </div>

      </section>


      {/* ADMIN NOTICE */}

      <section className="admin-user-notice">

        <ShieldCheck size={21} />

        <div>

          <strong>
            Administrator Controls
          </strong>

          <p>
            User changes are currently handled locally
            for frontend testing. They will be connected
            to the authentication and user-management
            backend later.
          </p>

        </div>

      </section>

    </main>
  );
}

export default ManageUsers;