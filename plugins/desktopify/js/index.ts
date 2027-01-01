import { Design } from '@valenced/discord/design'
import {
    onSettingsModulesLoaded,
    registerSettingsSection,
    registerSettingsItem,
} from '@valenced/discord/modules/settings'

function DesktopifyScreen() {
    return (
        <Design.Stack>
            <Design.Text>
                Desktopify
            </Design.Text>

            <Design.Text>
                Bring Discord Desktop features to Mobile.
            </Design.Text>

            <Design.Text>
                Server Profile
            </Design.Text>
            <Design.Text>
                Server Tag
            </Design.Text>
            <Design.Text>
                Engagement
            </Design.Text>
            <Design.Text>
                Boost Perks
            </Design.Text>
            <Design.Text>
                Emoji and Stickers
            </Design.Text>
            <Design.Text>
                Members and Roles
            </Design.Text>
            <Design.Text>
                Invites and Integrations
            </Design.Text>
            <Design.Text>
                Audit Log and Bans
            </Design.Text>
            <Design.Text>
                Server Template
            </Design.Text>
        </Design.Stack>
    )
}

export default plugin({
    start({ cleanup }) {
        cleanup(
            onSettingsModulesLoaded(() => {
                cleanup(
                    registerSettingsSection('DESKTOPIFY', {
                        label: 'Desktopify',
                        settings: ['DESKTOPIFY_MAIN'],
                    }),

                    registerSettingsItem('DESKTOPIFY_MAIN', {
                        type: 'route',
                        title: () => 'Desktopify',
                        screen: {
                            route: 'DesktopifyScreen',
                            getComponent: () => DesktopifyScreen,
                        },
                    }),
                )
            }),
        )
    },
})
