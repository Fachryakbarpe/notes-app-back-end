import UserRepositories from '../repositories/user-repositories.js';
import response from '../../../utils/response.js';
import { InvariantError } from '../../../exceptions/index.js';
import { NotFoundError } from '../../../exceptions/index.js';

export const createUser = async (req, response, next) => {
  const { username, password, fullname } = req.validated;

  const isUsernameExist = await UserRepositories.verifyNewUsername(username);

  if (isUsernameExist){
    return next(new InvariantError('Gagal menambahkan user. Username sudah digunakan.'));
  }

  const user = await UserRepositories.createUser({
    username,
    password,
    fullname,
  });

  if (!user){
    return next(new InvariantError('User gagal ditambahkan'));
  }

  return response(response, 201, 'User berhasil ditambahkan', user);
};


export const getUserById = async (req, res, next) => {
  const { id } = req.params;
  const user = await UserRepositories.getUserById(id);

  if (!user){
    return next(new NotFoundError('User tidak ditemukan'));
  }

  return response(res, 200, 'User berhasil ditampilkan', user);
};