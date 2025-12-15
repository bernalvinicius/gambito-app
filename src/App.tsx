import { connect } from 'react-redux';
import Counter from './components/Counter';
import { increment, decrement } from './redux/actions';
import type { RootState } from './redux/store';

const mapStateToProps = (state: RootState) => ({
  count: state.count,
});

const mapDispatchToProps = {
  increment,
  decrement,
};

export default connect(mapStateToProps, mapDispatchToProps)(Counter);
