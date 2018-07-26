const { __ } = wp.i18n;

const { Component, Fragment } = wp.element;
const { PluginSidebar, PluginSidebarMoreMenuItem } = wp.editPost;
const { Panel, PanelBody, Button } = wp.components;
const { registerPlugin } = wp.plugins;

import '../../../css/admin/sidebar.scss';

import Relations from './relations';
import AddRelationModal from '../modal';

class Sidebar extends Component {
	constructor() {
		super( ...arguments );

		this.state = {
			isModalOpen: false,
		}
	}

	openModal() {
		if ( ! this.state.isModalOpen ) {
			this.setState( { isModalOpen: true } );
		}
	}

	closeModal() {
		if ( this.state.isModalOpen ) {
			this.setState( { isModalOpen: false } );
		}
	}

	render() {
		return (
			<Fragment>
				<PluginSidebarMoreMenuItem
					name="menu-custom-related-posts"
					target="sidebar-custom-related-posts"
					icon="admin-links"
				>
				Custom Related Posts
				</PluginSidebarMoreMenuItem>
				<PluginSidebar
					name="sidebar-custom-related-posts"
					title="Custom Related Posts"
					icon="admin-links"
				>
					<Panel>
						<PanelBody title={ __( 'Relations' ) }>
							<Relations />
							<Button
								isPrimary={true}
								onClick={ this.openModal.bind(this) }
							>{ __( 'Add Relations' ) }</Button>
						</PanelBody>
					</Panel>
				</PluginSidebar>
				{
					this.state.isModalOpen
					&&
					<AddRelationModal
						onClose={this.closeModal.bind(this)}
					/>
				}
			</Fragment>
	) }
}

registerPlugin( 'custom-related-posts', {
	render: Sidebar,
} );