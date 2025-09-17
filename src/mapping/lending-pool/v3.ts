// 我们只从 generated 里导入我们自己定义的实体
import { Supply } from '../../../generated/AaveV3Pool/AaveV3Pool';
import { Deposit, User } from '../../../generated/schema';

// 我们只保留 handleSupply 这一个函数
export function handleSupply(event: Supply): void {
  let user = User.load(event.params.user);
  if (user == null) {
    user = new User(event.params.user);
    user.save();
  }

  const deposit = new Deposit(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );

  deposit.user = user.id;
  deposit.amount = event.params.amount;
  deposit.timestamp = event.block.timestamp;

  deposit.save();
}